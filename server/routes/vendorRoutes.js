import { Router } from 'express'
import { getVendors } from '../controllers/vendorController.js'

const router = Router()

router.get('/', getVendors)

export default router
