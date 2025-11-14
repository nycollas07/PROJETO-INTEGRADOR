import express from 'express'
import { getAddresses, createAddress, updateAddress, deleteAddress, validateCEP } from '../controllers/addressController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

router.get('/', getAddresses)
router.post('/', createAddress)
router.put('/:id', updateAddress)
router.delete('/:id', deleteAddress)
router.get('/validate-cep/:cep', validateCEP)

export default router
