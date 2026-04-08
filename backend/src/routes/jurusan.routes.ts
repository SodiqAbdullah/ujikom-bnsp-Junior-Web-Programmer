import { Router } from 'express'
import { getAllJurusan, createJurusan, updateJurusan, deleteJurusan } from '../controllers/jurusan.controller'

const router = Router()
router.get('/', getAllJurusan)
router.post('/', createJurusan)
router.put('/:kd_jurusan', updateJurusan)
router.delete('/:kd_jurusan', deleteJurusan)

export default router