import express from 'express'
import { createReview, getProductReviews, getUserReviews } from '../controllers/reviewController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/product/:productId', getProductReviews)
router.use(protect)
router.post('/', createReview)
router.get('/user', getUserReviews)

export default router
