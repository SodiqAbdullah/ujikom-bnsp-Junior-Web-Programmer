export interface Jurusan {
  kd_jurusan: string
  nm_jurusan: string
  durasi: string
  biaya: number
}

export interface Peserta {
  id_peserta: number
  kd_jurusan: string
  nm_peserta: string
  jekel: string
  alamat: string
  no_hp: string
  jurusan?: Jurusan
}

export interface Pendaftaran {
  id_daftar: number
  id_peserta: number
  kd_jurusan: string
  tgl_daftar: string
  status: 'Aktif' | 'Selesai' | 'Batal'
  peserta?: Peserta
  jurusan?: Jurusan
}