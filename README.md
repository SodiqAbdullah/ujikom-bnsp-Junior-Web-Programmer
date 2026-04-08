# Aplikasi Lembaga Kursus

Project ini terdiri dari:

- `frontend`: Vue 3 + Vite + TypeScript
- `backend`: Express + TypeScript + Prisma + PostgreSQL

## Prasyarat

Sebelum menjalankan project, pastikan sudah terpasang:

- Node.js 20+
- npm
- PostgreSQL

## Struktur Folder

```text
Typescript/
├── backend
└── frontend
```

## 1. Setup Database

Buat database PostgreSQL terlebih dahulu, misalnya:

```sql
CREATE DATABASE kursus_db;
```

Lalu cek file environment backend di `backend/.env`.

Contoh konfigurasi yang saat ini dipakai:

```env
DATABASE_URL="postgresql://postgres:root@localhost:5432/kursus_db"
```

Jika username, password, port, atau nama database Anda berbeda, silakan sesuaikan nilainya.

## 2. Install Dependency

Masuk ke folder backend lalu install dependency:

```sh
cd backend
npm install
```

Masuk ke folder frontend lalu install dependency:

```sh
cd ../frontend
npm install
```

## 3. Jalankan Migrasi Database

Setelah dependency backend terpasang, jalankan migrasi Prisma:

```sh
cd ../backend
npx prisma migrate deploy
```

Jika ingin memastikan Prisma Client ikut tergenerate:

```sh
npx prisma generate
```

## 4. Menjalankan Backend

Jalankan backend dari folder `backend`:

```sh
npm run dev
```

Backend akan berjalan di:

```text
http://localhost:3030
```

## 5. Menjalankan Frontend

Buka terminal baru, lalu jalankan frontend dari folder `frontend`:

```sh
cd frontend
npm run dev
```

Frontend biasanya akan berjalan di:

```text
http://localhost:5173
```

## 6. Akses Aplikasi

Jika backend dan frontend sudah berjalan, buka browser ke:

```text
http://localhost:5173
```

## Script yang Tersedia

### Backend

```sh
npm run dev
npm run build
npm run start
```

Keterangan:

- `npm run dev`: menjalankan backend mode development
- `npm run build`: compile TypeScript backend
- `npm run start`: menjalankan hasil build dari folder `dist`

### Frontend

```sh
npm run dev
npm run build
npm run preview
npm run type-check
```

Keterangan:

- `npm run dev`: menjalankan frontend mode development
- `npm run build`: build frontend untuk production
- `npm run preview`: preview hasil build frontend
- `npm run type-check`: pengecekan TypeScript Vue

## Verifikasi Cepat

Urutan paling aman untuk menjalankan project:

```sh
cd backend
npm install
npx prisma migrate deploy
npm run dev
```

Terminal kedua:

```sh
cd frontend
npm install
npm run dev
```

## Catatan

- Backend mengizinkan akses CORS dari `http://localhost:5173`
- Fitur download PDF dashboard menggunakan print browser, lalu pilih `Save as PDF`
- Jika database kosong, data master seperti jurusan perlu ditambahkan terlebih dahulu lewat aplikasi atau proses seed yang Anda siapkan
