import { Router } from 'express'
import { getAllPeserta, createPeserta, updatePeserta, deletePeserta } from '../controllers/peserta.controller'

const router = Router()
router.get('/', getAllPeserta)
router.post('/', createPeserta)
router.put('/:id', updatePeserta)
router.delete('/:id', deletePeserta)

export default router