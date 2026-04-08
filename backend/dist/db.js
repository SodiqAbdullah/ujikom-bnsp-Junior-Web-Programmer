"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("@prisma/client");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config(); // Membaca file .env
const connectionString = process.env.DATABASE_URL;
// UNTUK DEBUGGING
console.log("CEK DATABASE URL:", connectionString);
if (!connectionString) {
    throw new Error("ERROR: DATABASE_URL tidak terbaca dari file .env!");
}
// 1. Inisialisasi Driver Adapter
const pool = new pg_1.Pool({ connectionString });
const adapter = new adapter_pg_1.PrismaPg(pool);
// 2. Inisialisasi Prisma Client dengan adapter
const prisma = new client_1.PrismaClient({ adapter });
exports.default = prisma;
