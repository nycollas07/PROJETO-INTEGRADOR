import express from 'express'
import { validateCoupon, applyCoupon } from '../controllers/couponController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

router.post('/validate', validateCoupon)
router.post('/apply', applyCoupon)

export default router
