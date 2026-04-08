import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config(); // Membaca file .env

const connectionString = process.env.DATABASE_URL;

// UNTUK DEBUGGING
console.log("CEK DATABASE URL:", connectionString);

if (!connectionString) {
  throw new Error("ERROR: DATABASE_URL tidak terbaca dari file .env!");
}

// 1. Inisialisasi Driver Adapter
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 2. Inisialisasi Prisma Client dengan adapter
const prisma = new PrismaClient({ adapter });

export default prisma;