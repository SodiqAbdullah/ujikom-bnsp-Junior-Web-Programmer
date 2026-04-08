import { Request, Response } from 'express'
import prisma from '../db'

export const getAllPeserta = async (req: Request, res: Response) => {
  const { search } = req.query
  const data = await prisma.peserta.findMany({
    where: search ? { nm_peserta: { contains: search as string, mode: 'insensitive' } } : undefined,
    include: { jurusan: true },
  })
  res.json(data)
}

export const createPeserta = async (req: Request, res: Response) => {
  const { nm_peserta, kd_jurusan, jekel, alamat, no_hp } = req.body
  if (!nm_peserta || !kd_jurusan || !jekel || !alamat || !no_hp) {
    return res.status(400).json({ message: 'Semua field wajib diisi' })
  }
  const data = await prisma.peserta.create({ data: req.body })
  res.status(201).json(data)
}

export const updatePeserta = async (req: Request, res: Response) => {
  // FIX: Parse id_peserta sebagai String terlebih dahulu, lalu konversi ke integer
  
  const id_peserta = parseInt(req.params.id as string)
  
  const data = await prisma.peserta.update({
    where: { id_peserta },
    data: req.body,
  })
  res.json(data)
}

export const deletePeserta = async (req: Request, res: Response) => {
  // FIX: Parse id_peserta sebagai String terlebih dahulu, lalu konversi ke integer
  const id_peserta = parseInt(req.params.id as string)

  await prisma.peserta.delete({ where: { id_peserta } })
  res.json({ message: 'Peserta berhasil dihapus' })
}