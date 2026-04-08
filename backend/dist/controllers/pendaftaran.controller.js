"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePendaftaran = exports.updatePendaftaran = exports.updateStatus = exports.createPendaftaran = exports.getAllPendaftaran = void 0;
const db_1 = __importDefault(require("../db"));
const getAllPendaftaran = async (_req, res) => {
    const data = await db_1.default.pendaftaran.findMany({
        include: { peserta: true, jurusan: true },
    });
    res.json(data);
};
exports.getAllPendaftaran = getAllPendaftaran;
const createPendaftaran = async (req, res) => {
    const id_peserta = Number(req.body.id_peserta);
    const kd_jurusan = req.body.kd_jurusan;
    if (!id_peserta || !kd_jurusan) {
        return res.status(400).json({ message: 'id_peserta dan kd_jurusan wajib diisi' });
    }
    const peserta = await db_1.default.peserta.findUnique({
        where: { id_peserta },
    });
    if (!peserta) {
        return res.status(404).json({ message: 'Peserta tidak ditemukan' });
    }
    if (peserta.kd_jurusan !== kd_jurusan) {
        return res.status(400).json({
            message: 'Jurusan pendaftaran harus sama dengan jurusan yang dipilih peserta',
        });
    }
    const data = await db_1.default.pendaftaran.create({
        data: {
            id_peserta,
            kd_jurusan,
        },
    });
    res.status(201).json(data);
};
exports.createPendaftaran = createPendaftaran;
const updateStatus = async (req, res) => {
    // FIX: Parse id_daftar sebagai String terlebih dahulu, lalu konversi ke integer
    const id_daftar = parseInt(req.params.id);
    const { status } = req.body;
    const data = await db_1.default.pendaftaran.update({
        where: { id_daftar },
        data: { status },
    });
    res.json(data);
};
exports.updateStatus = updateStatus;
// backup update dan delete
const updatePendaftaran = async (req, res) => {
    // FIX: Parse id_daftar sebagai String terlebih dahulu, lalu konversi ke integer
    const id_daftar = parseInt(req.params.id);
    const id_peserta = Number(req.body.id_peserta);
    const kd_jurusan = req.body.kd_jurusan;
    const { status } = req.body;
    const peserta = await db_1.default.peserta.findUnique({
        where: { id_peserta },
    });
    if (!peserta) {
        return res.status(404).json({ message: 'Peserta tidak ditemukan' });
    }
    if (peserta.kd_jurusan !== kd_jurusan) {
        return res.status(400).json({
            message: 'Jurusan pendaftaran harus sama dengan jurusan yang dipilih peserta',
        });
    }
    const data = await db_1.default.pendaftaran.update({
        where: { id_daftar },
        data: { id_peserta, kd_jurusan, status },
    });
    res.json(data);
};
exports.updatePendaftaran = updatePendaftaran;
const deletePendaftaran = async (req, res) => {
    const id_daftar = parseInt(req.params.id);
    await db_1.default.pendaftaran.delete({ where: { id_daftar } });
    res.status(204).send();
};
exports.deletePendaftaran = deletePendaftaran;
