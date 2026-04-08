import { Router } from 'express'
import { getAllPendaftaran, createPendaftaran, updateStatus, updatePendaftaran, deletePendaftaran } from '../controllers/pendaftaran.controller'

const router = Router()
router.get('/', getAllPendaftaran)
router.post('/', createPendaftaran)
router.patch('/:id/status', updateStatus)

router.put('/:id', updatePendaftaran) // backup update
router.delete('/:id', deletePendaftaran) // backup delete

export default router