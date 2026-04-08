"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePeserta = exports.updatePeserta = exports.createPeserta = exports.getAllPeserta = void 0;
const db_1 = __importDefault(require("../db"));
const getAllPeserta = async (req, res) => {
    const { search } = req.query;
    const data = await db_1.default.peserta.findMany({
        where: search ? { nm_peserta: { contains: search, mode: 'insensitive' } } : undefined,
        include: { jurusan: true },
    });
    res.json(data);
};
exports.getAllPeserta = getAllPeserta;
const createPeserta = async (req, res) => {
    const { nm_peserta, kd_jurusan, jekel, alamat, no_hp } = req.body;
    if (!nm_peserta || !kd_jurusan || !jekel || !alamat || !no_hp) {
        return res.status(400).json({ message: 'Semua field wajib diisi' });
    }
    const data = await db_1.default.peserta.create({ data: req.body });
    res.status(201).json(data);
};
exports.createPeserta = createPeserta;
const updatePeserta = async (req, res) => {
    // FIX: Parse id_peserta sebagai String terlebih dahulu, lalu konversi ke integer
    const id_peserta = parseInt(req.params.id);
    const data = await db_1.default.peserta.update({
        where: { id_peserta },
        data: req.body,
    });
    res.json(data);
};
exports.updatePeserta = updatePeserta;
const deletePeserta = async (req, res) => {
    // FIX: Parse id_peserta sebagai String terlebih dahulu, lalu konversi ke integer
    const id_peserta = parseInt(req.params.id);
    await db_1.default.peserta.delete({ where: { id_peserta } });
    res.json({ message: 'Peserta berhasil dihapus' });
};
exports.deletePeserta = deletePeserta;
