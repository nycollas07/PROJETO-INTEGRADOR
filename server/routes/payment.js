import express from 'express'
import { getPaymentMethods, addPaymentMethod, deletePaymentMethod, processPayment } from '../controllers/paymentController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

router.get('/', getPaymentMethods)
router.post('/', addPaymentMethod)
router.delete('/:id', deletePaymentMethod)
router.post('/process', processPayment)

export default router
