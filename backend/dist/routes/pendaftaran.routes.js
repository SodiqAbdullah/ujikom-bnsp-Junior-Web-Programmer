"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const pendaftaran_controller_1 = require("../controllers/pendaftaran.controller");
const router = (0, express_1.Router)();
router.get('/', pendaftaran_controller_1.getAllPendaftaran);
router.post('/', pendaftaran_controller_1.createPendaftaran);
router.patch('/:id/status', pendaftaran_controller_1.updateStatus);
router.put('/:id', pendaftaran_controller_1.updatePendaftaran); // backup update
router.delete('/:id', pendaftaran_controller_1.deletePendaftaran); // backup delete
exports.default = router;
