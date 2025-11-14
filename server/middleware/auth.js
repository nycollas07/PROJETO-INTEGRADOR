import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
  let token

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1]

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      // Get user from token
      req.user = await User.findById(decoded.id).select('-password')

      if (!req.user) {
        return res.status(401).json({ success: false, error: 'Usuário não encontrado' })
      }

      next()
    } catch (error) {
      console.error(error)
      return res.status(401).json({ success: false, error: 'Token inválido' })
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Não autorizado, token não fornecido' })
  }
}

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Usuário com role ${req.user.role} não tem permissão para acessar esta rota`
      })
    }
    next()
  }
}
