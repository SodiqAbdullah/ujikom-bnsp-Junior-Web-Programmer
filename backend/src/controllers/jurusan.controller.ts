import { Request, Response } from 'express'
import prisma from '../db'

export const getAllJurusan = async (_req: Request, res: Response) => {
  const data = await prisma.jurusan.findMany()
  res.json(data)
}

export const createJurusan = async (req: Request, res: Response) => {
  const { kd_jurusan, nm_jurusan, durasi, biaya } = req.body
  if (!kd_jurusan || !nm_jurusan || !durasi || !biaya) {
    return res.status(400).json({ message: 'Semua field wajib diisi' })
  }
  const data = await prisma.jurusan.create({ data: req.body })
  res.status(201).json(data)
}

export const updateJurusan = async (req: Request, res: Response) => {
  // FIX: Deklarasikan secara eksplisit sebagai string
  const kd_jurusan = req.params.kd_jurusan as string;
  
  const data = await prisma.jurusan.update({
    where: { kd_jurusan },
    data: req.body,
  })
  res.json(data)
}

export const deleteJurusan = async (req: Request, res: Response) => {
  // FIX: Deklarasikan secara eksplisit sebagai string
  const kd_jurusan = req.params.kd_jurusan as string;
  
  await prisma.jurusan.delete({ where: { kd_jurusan } })
  res.json({ message: 'Jurusan berhasil dihapus' })
}