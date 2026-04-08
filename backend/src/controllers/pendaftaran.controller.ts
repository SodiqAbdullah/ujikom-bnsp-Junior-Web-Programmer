import { Request, Response } from 'express'
import prisma from '../db'

export const getAllPendaftaran = async (_req: Request, res: Response) => {
  const data = await prisma.pendaftaran.findMany({
    include: { peserta: true, jurusan: true },
  })
  res.json(data)
}

export const createPendaftaran = async (req: Request, res: Response) => {
  const id_peserta = Number(req.body.id_peserta)
  const kd_jurusan = req.body.kd_jurusan as string

  if (!id_peserta || !kd_jurusan) {
    return res.status(400).json({ message: 'id_peserta dan kd_jurusan wajib diisi' })
  }

  const peserta = await prisma.peserta.findUnique({
    where: { id_peserta },
  })

  if (!peserta) {
    return res.status(404).json({ message: 'Peserta tidak ditemukan' })
  }

  if (peserta.kd_jurusan !== kd_jurusan) {
    return res.status(400).json({
      message: 'Jurusan pendaftaran harus sama dengan jurusan yang dipilih peserta',
    })
  }

  const data = await prisma.pendaftaran.create({
    data: {
      id_peserta,
      kd_jurusan,
    },
  })
  res.status(201).json(data)
}

export const updateStatus = async (req: Request, res: Response) => {
  // FIX: Parse id_daftar sebagai String terlebih dahulu, lalu konversi ke integer
  const id_daftar = parseInt(req.params.id as string)
  const { status } = req.body
  const data = await prisma.pendaftaran.update({
    where: { id_daftar },
    data: { status },
  })
  res.json(data)
}

// backup update dan delete

export const updatePendaftaran = async (req: Request, res: Response) => {
  // FIX: Parse id_daftar sebagai String terlebih dahulu, lalu konversi ke integer
  const id_daftar = parseInt(req.params.id as string)
  const id_peserta = Number(req.body.id_peserta)
  const kd_jurusan = req.body.kd_jurusan as string
  const { status } = req.body

  const peserta = await prisma.peserta.findUnique({
    where: { id_peserta },
  })

  if (!peserta) {
    return res.status(404).json({ message: 'Peserta tidak ditemukan' })
  }

  if (peserta.kd_jurusan !== kd_jurusan) {
    return res.status(400).json({
      message: 'Jurusan pendaftaran harus sama dengan jurusan yang dipilih peserta',
    })
  }

  const data = await prisma.pendaftaran.update({
    where: { id_daftar },
    data: { id_peserta, kd_jurusan, status },
  })
  res.json(data)
}

export const deletePendaftaran = async (req: Request, res: Response) => {
  const id_daftar = parseInt(req.params.id as string)

  await prisma.pendaftaran.delete({ where: { id_daftar } })
  res.status(204).send()
}
