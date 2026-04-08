
<template>
  <div class="dashboard-page">
    <h1>Dashboard Kursus</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">Total Peserta</span>
        <strong class="stat-value">{{ peserta.length }}</strong>
      </div>
      <div class="stat-card">
        <span class="stat-label">Total Jurusan</span>
        <strong class="stat-value">{{ jurusan.length }}</strong>
      </div>
      <div class="stat-card">
        <span class="stat-label">Total Pendaftaran</span>
        <strong class="stat-value">{{ pendaftaran.length }}</strong>
      </div>
      <div class="stat-card">
        <span class="stat-label">Status Aktif</span>
        <strong class="stat-value">{{ totalAktif }}</strong>
      </div>
    </div>

    <div class="toolbar">
      <input v-model="search" placeholder="🔍 Cari nama peserta..." class="search" />
      <button type="button" class="btn-pdf" @click="downloadDashboardPdf">Download PDF</button>
    </div>

    <table class="tabel">
      <thead><tr><th>No</th><th>Nama</th><th>Jurusan</th><th>Jenis Kelamin</th><th>No HP</th></tr></thead>
      <tbody>
        <tr v-for="(p, i) in filteredPeserta" :key="p.id_peserta">
          <td>{{ i + 1 }}</td><td>{{ p.nm_peserta }}</td><td>{{ p.jurusan?.nm_jurusan }}</td><td>{{ p.jekel }}</td><td>{{ p.no_hp }}</td>
        </tr>
        <tr v-if="filteredPeserta.length === 0">
          <td colspan="5" style="text-align:center">Data peserta tidak ditemukan</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { getPeserta, getJurusan, getPendaftaran } from '../services/api'
import type { Jurusan, Pendaftaran, Peserta } from '../types'

const peserta = ref<Peserta[]>([])
const jurusan = ref<Jurusan[]>([])
const pendaftaran = ref<Pendaftaran[]>([])
const search = ref('')

const filteredPeserta = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  if (!keyword) {
    return peserta.value
  }

  return peserta.value.filter((item) =>
    item.nm_peserta.toLowerCase().includes(keyword)
  )
})

const totalAktif = computed(() =>
  pendaftaran.value.filter((item) => item.status === 'Aktif').length
)

const downloadDashboardPdf = () => {
  window.print()
}

const fetchData = async () => {
  const [resPeserta, resJurusan, resPendaftaran] = await Promise.all([
    getPeserta(),
    getJurusan(),
    getPendaftaran(),
  ])

  peserta.value = resPeserta.data
  jurusan.value = resJurusan.data
  pendaftaran.value = resPendaftaran.data
}

onMounted(fetchData)
</script>

<style scoped>
h1 { margin-bottom: 16px; }
.stats-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:16px; margin-bottom:24px; }
.stat-card { background:linear-gradient(135deg, #eff6ff, #dbeafe); border:1px solid #bfdbfe; border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:6px; }
.stat-label { color:#1d4ed8; font-size:.95rem; font-weight:600; }
.stat-value { color:#1e3a8a; font-size:1.8rem; }
.toolbar { display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:16px; flex-wrap:wrap; }
.search { padding:8px 12px; width:300px; border:1px solid #ccc; border-radius:6px; }
.btn-pdf { background:#1d4ed8; color:white; border:none; border-radius:8px; padding:10px 16px; cursor:pointer; font-weight:600; }
.tabel  { width:100%; border-collapse:collapse; }
.tabel th, .tabel td { border:1px solid #ddd; padding:10px; text-align:left; }
.tabel th { background:#2563eb; color:white; }
.tabel tr:nth-child(even) { background:#f3f4f6; }

@media print {
  .toolbar {
    display: none;
  }

  .dashboard-page {
    padding: 0;
  }

  .stats-grid {
    margin-bottom: 16px;
  }
}
</style>
