import express from 'express'
import { body } from 'express-validator'
import {
  register,
  login,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
  googleAuth,
  googleCallback,
  facebookAuth,
  facebookCallback,
  enable2FA,
  verify2FA,
  disable2FA
} from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// Register
router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Nome deve ter no mínimo 2 caracteres'),
  body('email').isEmail().normalizeEmail().withMessage('Email inválido'),
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .withMessage('Senha deve conter maiúscula, minúscula, número e caractere especial')
], register)

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Email inválido'),
  body('password').notEmpty().withMessage('Senha é obrigatória')
], login)

// Logout
router.post('/logout', protect, logout)

// Refresh token
router.post('/refresh-token', refreshToken)

// Forgot password
router.post('/forgot-password', [
  body('email').isEmail().normalizeEmail().withMessage('Email inválido')
], forgotPassword)

// Reset password
router.post('/reset-password/:token', [
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .withMessage('Senha deve conter maiúscula, minúscula, número e caractere especial')
], resetPassword)

// Google OAuth
router.get('/google', googleAuth)
router.get('/google/callback', googleCallback)

// Facebook OAuth
router.get('/facebook', facebookAuth)
router.get('/facebook/callback', facebookCallback)

// 2FA
router.post('/2fa/enable', protect, enable2FA)
router.post('/2fa/verify', protect, verify2FA)
router.post('/2fa/disable', protect, disable2FA)

export default router
