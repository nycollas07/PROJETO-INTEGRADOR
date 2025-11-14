import express from 'express'
import { getProducts, getProduct, searchProducts, getByCategory } from '../controllers/productController.js'

const router = express.Router()

router.get('/', getProducts)
router.get('/search', searchProducts)
router.get('/category/:category', getByCategory)
router.get('/:id', getProduct)

export default router
