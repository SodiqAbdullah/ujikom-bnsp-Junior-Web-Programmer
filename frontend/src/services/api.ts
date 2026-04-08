import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:3030/api' })

export const getJurusan = () => api.get('/jurusan')
export const createJurusan = (data: object) => api.post('/jurusan', data)
export const updateJurusan = (kd: string, data: object) => api.put(`/jurusan/${kd}`, data)
export const deleteJurusan = (kd: string) => api.delete(`/jurusan/${kd}`)

export const getPeserta = (search?: string) => api.get('/peserta', { params: search ? { search } : {} })
export const createPeserta = (data: object) => api.post('/peserta', data)
export const updatePeserta = (id: number, data: object) => api.put(`/peserta/${id}`, data)
export const deletePeserta = (id: number) => api.delete(`/peserta/${id}`)

export const getPendaftaran = () => api.get('/pendaftaran')
export const createPendaftaran = (data: object) => api.post('/pendaftaran', data)
export const updateStatus = (id: number, status: string) => api.patch(`/pendaftaran/${id}/status`, { status })