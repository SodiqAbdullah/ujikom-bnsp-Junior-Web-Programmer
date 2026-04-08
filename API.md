# Dokumentasi API

Dokumentasi ini menjelaskan endpoint backend untuk aplikasi Lembaga Kursus.

## Base URL

```text
http://localhost:3030/api
```

## Format Data

- Semua request dan response menggunakan JSON
- Header yang umum dipakai:

```http
Content-Type: application/json
```

## Ringkasan Endpoint

### Jurusan

- `GET /jurusan`
- `POST /jurusan`
- `PUT /jurusan/:kd_jurusan`
- `DELETE /jurusan/:kd_jurusan`

### Peserta

- `GET /peserta`
- `POST /peserta`
- `PUT /peserta/:id`
- `DELETE /peserta/:id`

### Pendaftaran

- `GET /pendaftaran`
- `POST /pendaftaran`
- `PATCH /pendaftaran/:id/status`
- `PUT /pendaftaran/:id`
- `DELETE /pendaftaran/:id`

## 1. Jurusan

### GET `/jurusan`

Mengambil semua data jurusan.

Contoh response:

```json
[
  {
    "kd_jurusan": "JRS-001",
    "nm_jurusan": "Operator Komputer",
    "durasi": "3 Bulan",
    "biaya": 1000000
  }
]
```

### POST `/jurusan`

Menambahkan data jurusan baru.

Request body:

```json
{
  "kd_jurusan": "JRS-004",
  "nm_jurusan": "Web Development",
  "durasi": "6 Bulan",
  "biaya": 1500000
}
```

Response sukses:

```json
{
  "kd_jurusan": "JRS-004",
  "nm_jurusan": "Web Development",
  "durasi": "6 Bulan",
  "biaya": 1500000
}
```

Response gagal:

```json
{
  "message": "Semua field wajib diisi"
}
```

### PUT `/jurusan/:kd_jurusan`

Mengubah data jurusan berdasarkan `kd_jurusan`.

Contoh:

```http
PUT /jurusan/JRS-001
```

Request body:

```json
{
  "nm_jurusan": "Operator Komputer Lanjutan",
  "durasi": "4 Bulan",
  "biaya": 1250000
}
```

### DELETE `/jurusan/:kd_jurusan`

Menghapus data jurusan berdasarkan `kd_jurusan`.

Contoh response:

```json
{
  "message": "Jurusan berhasil dihapus"
}
```

## 2. Peserta

### GET `/peserta`

Mengambil semua data peserta beserta relasi jurusan.

Contoh response:

```json
[
  {
    "id_peserta": 1,
    "kd_jurusan": "JRS-001",
    "nm_peserta": "Budi Santoso",
    "jekel": "L",
    "alamat": "Jakarta",
    "no_hp": "081234567890",
    "jurusan": {
      "kd_jurusan": "JRS-001",
      "nm_jurusan": "Operator Komputer",
      "durasi": "3 Bulan",
      "biaya": 1000000
    }
  }
]
```

### GET `/peserta?search=nama`

Mencari peserta berdasarkan nama.

Contoh:

```http
GET /peserta?search=budi
```

### POST `/peserta`

Menambahkan peserta baru.

Request body:

```json
{
  "nm_peserta": "Budi Santoso",
  "jekel": "L",
  "alamat": "Jakarta",
  "no_hp": "081234567890",
  "kd_jurusan": "JRS-001"
}
```

Response gagal:

```json
{
  "message": "Semua field wajib diisi"
}
```

### PUT `/peserta/:id`

Mengubah data peserta berdasarkan `id_peserta`.

Contoh:

```http
PUT /peserta/1
```

Request body:

```json
{
  "nm_peserta": "Budi Santoso",
  "jekel": "L",
  "alamat": "Bandung",
  "no_hp": "081234567890",
  "kd_jurusan": "JRS-002"
}
```

### DELETE `/peserta/:id`

Menghapus peserta berdasarkan `id_peserta`.

Contoh response:

```json
{
  "message": "Peserta berhasil dihapus"
}
```

## 3. Pendaftaran

### GET `/pendaftaran`

Mengambil semua data pendaftaran beserta relasi peserta dan jurusan.

Contoh response:

```json
[
  {
    "id_daftar": 1,
    "id_peserta": 1,
    "kd_jurusan": "JRS-001",
    "tgl_daftar": "2026-04-09T03:00:00.000Z",
    "status": "Aktif",
    "peserta": {
      "id_peserta": 1,
      "kd_jurusan": "JRS-001",
      "nm_peserta": "Budi Santoso",
      "jekel": "L",
      "alamat": "Jakarta",
      "no_hp": "081234567890"
    },
    "jurusan": {
      "kd_jurusan": "JRS-001",
      "nm_jurusan": "Operator Komputer",
      "durasi": "3 Bulan",
      "biaya": 1000000
    }
  }
]
```

### POST `/pendaftaran`

Menambahkan data pendaftaran baru.

Request body:

```json
{
  "id_peserta": 1,
  "kd_jurusan": "JRS-001"
}
```

Aturan penting:

- `kd_jurusan` harus sama dengan jurusan yang dimiliki peserta
- Jika berbeda, request akan ditolak

Response gagal jika field kosong:

```json
{
  "message": "id_peserta dan kd_jurusan wajib diisi"
}
```

Response gagal jika peserta tidak ditemukan:

```json
{
  "message": "Peserta tidak ditemukan"
}
```

Response gagal jika jurusan tidak sesuai:

```json
{
  "message": "Jurusan pendaftaran harus sama dengan jurusan yang dipilih peserta"
}
```

### PATCH `/pendaftaran/:id/status`

Mengubah status pendaftaran.

Contoh:

```http
PATCH /pendaftaran/1/status
```

Request body:

```json
{
  "status": "Selesai"
}
```

Nilai status yang dipakai di aplikasi:

- `Aktif`
- `Selesai`
- `Batal`

### PUT `/pendaftaran/:id`

Mengubah data pendaftaran secara penuh.

Request body:

```json
{
  "id_peserta": 1,
  "kd_jurusan": "JRS-001",
  "status": "Aktif"
}
```

Aturan validasi jurusan sama seperti endpoint `POST /pendaftaran`.

### DELETE `/pendaftaran/:id`

Menghapus data pendaftaran berdasarkan `id_daftar`.

Contoh:

```http
DELETE /pendaftaran/1
```

Response sukses:

```text
204 No Content
```

## Catatan Tambahan

- Backend berjalan di port `3030`
- Frontend default berjalan di `http://localhost:5173`
- CORS backend saat ini mengizinkan origin `http://localhost:5173`
- Endpoint belum memakai autentikasi
