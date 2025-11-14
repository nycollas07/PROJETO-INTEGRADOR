import { validationResult } from 'express-validator'
import crypto from 'crypto'
import speakeasy from 'speakeasy'
import QRCode from 'qrcode'
import User from '../models/User.js'
import { sendEmail } from '../utils/email.js'
import passport from '../config/passport.js'

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() })
  }

  try {
    const { name, email, password } = req.body

    // Check if user exists
    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ success: false, error: 'Email já cadastrado' })
    }

    // Create user
    const user = await User.create({ name, email, password })

    // Generate tokens
    const accessToken = user.getSignedJwtToken()
    const refreshToken = user.getRefreshToken()

    // Save refresh token
    user.refreshTokens.push({ token: refreshToken })
    await user.save()

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          photo: user.photo
        },
        accessToken,
        refreshToken
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() })
  }

  try {
    const { email, password, twoFactorCode } = req.body

    // Check for user
    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({ success: false, error: 'Credenciais inválidas' })
    }

    // Check password
    const isMatch = await user.matchPassword(password)
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Credenciais inválidas' })
    }

    // Check 2FA if enabled
    if (user.twoFactorEnabled) {
      if (!twoFactorCode) {
        return res.status(200).json({
          success: true,
          requires2FA: true,
          message: 'Código 2FA necessário'
        })
      }

      const verified = speakeasy.totp.verify({
        secret: user.twoFactorSecret,
        encoding: 'base32',
        token: twoFactorCode
      })

      if (!verified) {
        return res.status(401).json({ success: false, error: 'Código 2FA inválido' })
      }
    }

    // Generate tokens
    const accessToken = user.getSignedJwtToken()
    const refreshToken = user.getRefreshToken()

    // Save refresh token
    user.refreshTokens.push({ token: refreshToken })
    await user.save()

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          photo: user.photo,
          twoFactorEnabled: user.twoFactorEnabled
        },
        accessToken,
        refreshToken
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req, res) => {
  try {
    const token = req.headers.authorization.split(' ')[1]
    
    // Remove refresh token
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { refreshTokens: { token } }
    })

    res.json({ success: true, message: 'Logout realizado com sucesso' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Refresh access token
// @route   POST /api/auth/refresh-token
// @access  Public
export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(401).json({ success: false, error: 'Refresh token não fornecido' })
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    
    // Find user with this refresh token
    const user = await User.findOne({
      _id: decoded.id,
      'refreshTokens.token': refreshToken
    })

    if (!user) {
      return res.status(401).json({ success: false, error: 'Refresh token inválido' })
    }

    // Generate new access token
    const accessToken = user.getSignedJwtToken()

    res.json({
      success: true,
      data: { accessToken }
    })
  } catch (error) {
    res.status(401).json({ success: false, error: 'Refresh token inválido' })
  }
}

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ success: false, error: 'Usuário não encontrado' })
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex')
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000 // 10 minutes

    await user.save()

    // Send email
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`
    const message = `Você solicitou a recuperação de senha. Clique no link para redefinir: ${resetUrl}`

    try {
      await sendEmail({
        to: user.email,
        subject: 'Recuperação de Senha',
        text: message
      })

      res.json({ success: true, message: 'Email de recuperação enviado' })
    } catch (error) {
      user.resetPasswordToken = undefined
      user.resetPasswordExpire = undefined
      await user.save()

      return res.status(500).json({ success: false, error: 'Erro ao enviar email' })
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Reset password
// @route   POST /api/auth/reset-password/:token
// @access  Public
export const resetPassword = async (req, res) => {
  try {
    const resetPasswordToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex')

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() }
    })

    if (!user) {
      return res.status(400).json({ success: false, error: 'Token inválido ou expirado' })
    }

    // Set new password
    user.password = req.body.password
    user.resetPasswordToken = undefined
    user.resetPasswordExpire = undefined
    await user.save()

    res.json({ success: true, message: 'Senha redefinida com sucesso' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Google OAuth
// @route   GET /api/auth/google
// @access  Public
export const googleAuth = passport.authenticate('google', {
  scope: ['profile', 'email']
})

// @desc    Google OAuth callback
// @route   GET /api/auth/google/callback
// @access  Public
export const googleCallback = (req, res, next) => {
  passport.authenticate('google', { session: false }, async (err, user) => {
    if (err || !user) {
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=google_auth_failed`)
    }

    const accessToken = user.getSignedJwtToken()
    const refreshToken = user.getRefreshToken()

    user.refreshTokens.push({ token: refreshToken })
    await user.save()

    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${accessToken}&refresh=${refreshToken}`)
  })(req, res, next)
}

// @desc    Facebook OAuth
// @route   GET /api/auth/facebook
// @access  Public
export const facebookAuth = passport.authenticate('facebook', {
  scope: ['email']
})

// @desc    Facebook OAuth callback
// @route   GET /api/auth/facebook/callback
// @access  Public
export const facebookCallback = (req, res, next) => {
  passport.authenticate('facebook', { session: false }, async (err, user) => {
    if (err || !user) {
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=facebook_auth_failed`)
    }

    const accessToken = user.getSignedJwtToken()
    const refreshToken = user.getRefreshToken()

    user.refreshTokens.push({ token: refreshToken })
    await user.save()

    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${accessToken}&refresh=${refreshToken}`)
  })(req, res, next)
}

// @desc    Enable 2FA
// @route   POST /api/auth/2fa/enable
// @access  Private
export const enable2FA = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)

    if (user.twoFactorEnabled) {
      return res.status(400).json({ success: false, error: '2FA já está ativado' })
    }

    // Generate secret
    const secret = speakeasy.generateSecret({
      name: `Food Delivery (${user.email})`
    })

    // Generate QR code
    const qrCode = await QRCode.toDataURL(secret.otpauth_url)

    // Save secret (not enabled yet)
    user.twoFactorSecret = secret.base32
    await user.save()

    res.json({
      success: true,
      data: {
        secret: secret.base32,
        qrCode
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Verify and activate 2FA
// @route   POST /api/auth/2fa/verify
// @access  Private
export const verify2FA = async (req, res) => {
  try {
    const { code } = req.body
    const user = await User.findById(req.user._id)

    if (!user.twoFactorSecret) {
      return res.status(400).json({ success: false, error: '2FA não foi configurado' })
    }

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token: code
    })

    if (!verified) {
      return res.status(400).json({ success: false, error: 'Código inválido' })
    }

    user.twoFactorEnabled = true
    await user.save()

    res.json({ success: true, message: '2FA ativado com sucesso' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// @desc    Disable 2FA
// @route   POST /api/auth/2fa/disable
// @access  Private
export const disable2FA = async (req, res) => {
  try {
    const { code } = req.body
    const user = await User.findById(req.user._id)

    if (!user.twoFactorEnabled) {
      return res.status(400).json({ success: false, error: '2FA não está ativado' })
    }

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token: code
    })

    if (!verified) {
      return res.status(400).json({ success: false, error: 'Código inválido' })
    }

    user.twoFactorEnabled = false
    user.twoFactorSecret = undefined
    await user.save()

    res.json({ success: true, message: '2FA desativado com sucesso' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
