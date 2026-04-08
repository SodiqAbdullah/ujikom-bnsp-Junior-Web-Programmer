"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteJurusan = exports.updateJurusan = exports.createJurusan = exports.getAllJurusan = void 0;
const db_1 = __importDefault(require("../db"));
const getAllJurusan = async (_req, res) => {
    const data = await db_1.default.jurusan.findMany();
    res.json(data);
};
exports.getAllJurusan = getAllJurusan;
const createJurusan = async (req, res) => {
    const { kd_jurusan, nm_jurusan, durasi, biaya } = req.body;
    if (!kd_jurusan || !nm_jurusan || !durasi || !biaya) {
        return res.status(400).json({ message: 'Semua field wajib diisi' });
    }
    const data = await db_1.default.jurusan.create({ data: req.body });
    res.status(201).json(data);
};
exports.createJurusan = createJurusan;
const updateJurusan = async (req, res) => {
    // FIX: Deklarasikan secara eksplisit sebagai string
    const kd_jurusan = req.params.kd_jurusan;
    const data = await db_1.default.jurusan.update({
        where: { kd_jurusan },
        data: req.body,
    });
    res.json(data);
};
exports.updateJurusan = updateJurusan;
const deleteJurusan = async (req, res) => {
    // FIX: Deklarasikan secara eksplisit sebagai string
    const kd_jurusan = req.params.kd_jurusan;
    await db_1.default.jurusan.delete({ where: { kd_jurusan } });
    res.json({ message: 'Jurusan berhasil dihapus' });
};
exports.deleteJurusan = deleteJurusan;
