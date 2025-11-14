import express from 'express'
import { getProfile, updateProfile, uploadPhoto, changePassword } from '../controllers/userController.js'
import { protect } from '../middleware/auth.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.use(protect) // All routes are protected

router.get('/profile', getProfile)
router.put('/profile', updateProfile)
router.post('/photo', upload.single('photo'), uploadPhoto)
router.put('/change-password', changePassword)

export default router
