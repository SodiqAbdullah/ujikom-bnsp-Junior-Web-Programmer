import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import jurusanRoutes from './routes/jurusan.routes'
import pesertaRoutes from './routes/peserta.routes'
import pendaftaranRoutes from './routes/pendaftaran.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3030

app.use(cors({ origin: 'http://localhost:5173' })) // URL Vue default
app.use(express.json())

app.use('/api/jurusan', jurusanRoutes)
app.use('/api/peserta', pesertaRoutes)
app.use('/api/pendaftaran', pendaftaranRoutes)

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})