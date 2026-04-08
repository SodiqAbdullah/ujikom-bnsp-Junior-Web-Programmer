
<template>
  <div>
    <h1>Data Pendaftaran</h1>
    <div class="toolbar">
      <button @click="showForm = true" class="btn-add">+ Pendaftaran Baru</button>

      <div class="sort-box">
        <label for="sort-order">Urutkan Tanggal:</label>
        <select id="sort-order" v-model="sortOrder">
          <option value="desc">Terbaru</option>
          <option value="asc">Terlama</option>
        </select>
      </div>
    </div>

    <div v-if="showForm" class="modal-overlay">
      <div class="modal">
        <h2>Pendaftaran Baru</h2>
        
        <label>Pilih Peserta:</label>
        <select v-model="form.id_peserta">
          <option value="" disabled>Pilih Peserta...</option>
          <option v-for="p in pesertaList" :key="p.id_peserta" :value="p.id_peserta">
            {{ p.nm_peserta }} (ID: {{ p.id_peserta }})
          </option>
        </select>
        
        <label>Jurusan Peserta:</label>
        <input
          :value="selectedPesertaLabel"
          type="text"
          disabled
          placeholder="Pilih peserta terlebih dahulu"
        />

        <p v-if="selectedPeserta" class="form-hint">
          Pendaftaran akan memakai jurusan yang sama dengan data peserta.
        </p>

        <div class="modal-actions">
          <button @click="simpan" class="btn-save">Daftarkan</button>
          <button @click="batalForm" class="btn-cancel">Batal</button>
        </div>
      </div>
    </div>

    <table class="tabel">
      <thead>
        <tr>
          <th>No Daftar</th><th>Tanggal</th><th>Nama Peserta</th>
          <th>Jurusan</th><th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="d in sortedPendaftaran" :key="d.id_daftar">
          <td>#{{ d.id_daftar }}</td>
          <td>{{ formatTanggal(d.tgl_daftar) }}</td>
          <td>{{ d.peserta?.nm_peserta }}</td>
          <td>{{ d.jurusan?.nm_jurusan }}</td>
          <td>
            <button
              type="button"
              :class="['badge', d.status.toLowerCase(), 'badge-button']"
              @click="bukaModalStatus(d)"
            >
              {{ d.status }}
            </button>
          </td>
        </tr>
        <tr v-if="sortedPendaftaran.length === 0">
          <td colspan="5" style="text-align:center">Belum ada data pendaftaran</td>
        </tr>
      </tbody>
    </table>

    <div v-if="statusTarget" class="modal-overlay">
      <div class="modal">
        <h2>Ubah Status</h2>
        <p class="modal-desc">
          Pilih status baru untuk pendaftaran
          <strong>#{{ statusTarget.id_daftar }}</strong>.
        </p>

        <div class="status-options">
          <button
            v-for="status in statusOptions"
            :key="status"
            type="button"
            :class="[
              'status-option',
              status.toLowerCase(),
              { active: statusTarget.status === status }
            ]"
            @click="ubahStatus(statusTarget.id_daftar, status)"
          >
            {{ status }}
          </button>
        </div>

        <div class="modal-actions">
          <button @click="tutupModalStatus" class="btn-cancel">Tutup</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'
import { getPendaftaran, createPendaftaran, updateStatus, getPeserta } from '../services/api'
import type { Pendaftaran, Peserta } from '../types'

const pendaftaran = ref<Pendaftaran[]>([])
const pesertaList = ref<Peserta[]>([])
const showForm = ref(false)
const statusTarget = ref<Pendaftaran | null>(null)
const statusOptions: Pendaftaran['status'][] = ['Aktif', 'Selesai', 'Batal']
const sortOrder = ref<'desc' | 'asc'>('desc')

const form = ref({ id_peserta: '', kd_jurusan: '' })

const selectedPeserta = computed(() => {
  const idPeserta = Number(form.value.id_peserta)
  return pesertaList.value.find((item) => item.id_peserta === idPeserta) ?? null
})

const selectedPesertaLabel = computed(() => {
  if (!selectedPeserta.value) {
    return ''
  }

  const namaJurusan = selectedPeserta.value.jurusan?.nm_jurusan ?? 'Jurusan tidak ditemukan'
  return `${namaJurusan} (${selectedPeserta.value.kd_jurusan})`
})

watch(selectedPeserta, (value) => {
  form.value.kd_jurusan = value?.kd_jurusan ?? ''
})

const getErrorMessage = (error: unknown) => {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error
  ) {
    const response = (error as { response?: { data?: { message?: unknown } } }).response
    if (typeof response?.data?.message === 'string') {
      return response.data.message
    }
  }

  return 'Terjadi kesalahan saat memproses data pendaftaran'
}

const sortedPendaftaran = computed(() => {
  return [...pendaftaran.value].sort((a, b) => {
    const first = new Date(a.tgl_daftar).getTime()
    const second = new Date(b.tgl_daftar).getTime()

    return sortOrder.value === 'desc' ? second - first : first - second
  })
})

const fetchData = async () => {
  const [resDaftar, resPeserta] = await Promise.all([
    getPendaftaran(), getPeserta()
  ])
  pendaftaran.value = resDaftar.data
  pesertaList.value = resPeserta.data
}

const formatTanggal = (isoString: string) => {
  return new Date(isoString).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}

const batalForm = () => {
  showForm.value = false
  form.value = { id_peserta: '', kd_jurusan: '' }
}

const bukaModalStatus = (data: Pendaftaran) => {
  statusTarget.value = data
}

const tutupModalStatus = () => {
  statusTarget.value = null
}

const simpan = async () => {
  if (!form.value.id_peserta || !selectedPeserta.value || !form.value.kd_jurusan) {
    return alert('Pilih peserta terlebih dahulu!')
  }

  try {
    await createPendaftaran({
      id_peserta: Number(form.value.id_peserta),
      kd_jurusan: form.value.kd_jurusan
    })

    batalForm()
    fetchData()
  } catch (error) {
    alert(getErrorMessage(error))
  }
}

const ubahStatus = async (id: number, statusBaru: Pendaftaran['status']) => {
  await updateStatus(id, statusBaru)
  tutupModalStatus()
  fetchData()
}

onMounted(fetchData)
</script>

<style scoped>
h1 { margin-bottom:16px; }
.toolbar { display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:16px; flex-wrap:wrap; }
.btn-add  { background:#16a34a; color:white; padding:8px 16px; border:none; border-radius:6px; cursor:pointer; }
.btn-save { background:#2563eb; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; }
.btn-cancel { background:#6b7280; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; margin-left:8px; }
.sort-box { display:flex; align-items:center; gap:8px; font-weight:600; }
.sort-box select { padding:8px 12px; border:1px solid #ccc; border-radius:6px; font-size:.95rem; }

.tabel  { width:100%; border-collapse:collapse; }
.tabel th, .tabel td { border:1px solid #ddd; padding:10px; text-align:left; }
.tabel th { background:#2563eb; color:white; }

.badge { padding: 4px 8px; border-radius: 12px; font-size: 0.85rem; font-weight: bold; color: white; }
.badge-button { border:none; cursor:pointer; }
.badge.aktif { background: #3b82f6; }
.badge.selesai { background: #10b981; }
.badge.batal { background: #ef4444; }

.modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.5); display:flex; align-items:center; justify-content:center; }
.modal { background:white; padding:24px; border-radius:12px; width:400px; display:flex; flex-direction:column; gap:10px; }
.modal-desc { margin: 0; color: #374151; }
.modal label { font-weight: bold; font-size: 0.9rem; margin-top: 5px; }
.modal input, .modal select { padding:8px; border:1px solid #ccc; border-radius:6px; font-size: 1rem; }
.modal input:disabled { background:#f3f4f6; color:#374151; }
.form-hint { margin:0; font-size:0.9rem; color:#2563eb; }
.modal-actions { display:flex; justify-content:flex-end; margin-top: 15px; }
.status-options { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-top:10px; }
.status-option { border:none; border-radius:8px; padding:10px 12px; color:white; font-weight:bold; cursor:pointer; }
.status-option.aktif { background:#3b82f6; }
.status-option.selesai { background:#10b981; }
.status-option.batal { background:#ef4444; }
.status-option.active { outline:3px solid rgba(37, 99, 235, 0.25); }
</style>
