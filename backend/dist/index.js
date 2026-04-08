"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const jurusan_routes_1 = __importDefault(require("./routes/jurusan.routes"));
const peserta_routes_1 = __importDefault(require("./routes/peserta.routes"));
const pendaftaran_routes_1 = __importDefault(require("./routes/pendaftaran.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3030;
app.use((0, cors_1.default)({ origin: 'http://localhost:5173' })); // URL Vue default
app.use(express_1.default.json());
app.use('/api/jurusan', jurusan_routes_1.default);
app.use('/api/peserta', peserta_routes_1.default);
app.use('/api/pendaftaran', pendaftaran_routes_1.default);
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
