-- CreateTable
CREATE TABLE "Jurusan" (
    "kd_jurusan" TEXT NOT NULL,
    "nm_jurusan" TEXT NOT NULL,
    "durasi" TEXT NOT NULL,
    "biaya" INTEGER NOT NULL,

    CONSTRAINT "Jurusan_pkey" PRIMARY KEY ("kd_jurusan")
);

-- CreateTable
CREATE TABLE "Peserta" (
    "id_peserta" SERIAL NOT NULL,
    "kd_jurusan" TEXT NOT NULL,
    "nm_peserta" TEXT NOT NULL,
    "jekel" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "no_hp" TEXT NOT NULL,

    CONSTRAINT "Peserta_pkey" PRIMARY KEY ("id_peserta")
);

-- CreateTable
CREATE TABLE "Pendaftaran" (
    "id_daftar" SERIAL NOT NULL,
    "id_peserta" INTEGER NOT NULL,
    "kd_jurusan" TEXT NOT NULL,
    "tgl_daftar" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'Aktif',

    CONSTRAINT "Pendaftaran_pkey" PRIMARY KEY ("id_daftar")
);

-- AddForeignKey
ALTER TABLE "Peserta" ADD CONSTRAINT "Peserta_kd_jurusan_fkey" FOREIGN KEY ("kd_jurusan") REFERENCES "Jurusan"("kd_jurusan") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pendaftaran" ADD CONSTRAINT "Pendaftaran_id_peserta_fkey" FOREIGN KEY ("id_peserta") REFERENCES "Peserta"("id_peserta") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pendaftaran" ADD CONSTRAINT "Pendaftaran_kd_jurusan_fkey" FOREIGN KEY ("kd_jurusan") REFERENCES "Jurusan"("kd_jurusan") ON DELETE RESTRICT ON UPDATE CASCADE;
