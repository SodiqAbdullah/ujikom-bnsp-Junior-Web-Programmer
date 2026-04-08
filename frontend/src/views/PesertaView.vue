
<template>
  <div>
    <h1>Data Peserta</h1>
    <button @click="bukaFormTambah" class="btn-add">+ Tambah Peserta</button>

    <div v-if="showForm" class="modal-overlay">
      <div class="modal">
        <h2>{{ isEdit ? 'Edit' : 'Tambah' }} Peserta</h2>
        
        <input v-model="form.nm_peserta" placeholder="Nama Lengkap" />
        
        <select v-model="form.jekel">
          <option value="" disabled>Pilih Jenis Kelamin</option>
          <option value="L">Laki-laki (L)</option>
          <option value="P">Perempuan (P)</option>
        </select>
        
        <input v-model="form.alamat" placeholder="Alamat" />
        <input v-model="form.no_hp" placeholder="Nomor HP" />
        
        <select v-model="form.kd_jurusan">
          <option value="" disabled>Pilih Jurusan...</option>
          <option v-for="j in jurusanList" :key="j.kd_jurusan" :value="j.kd_jurusan">
            {{ j.nm_jurusan }} ({{ j.kd_jurusan }})
          </option>
        </select>

        <div class="modal-actions">
          <button @click="simpan" class="btn-save">Simpan</button>
          <button @click="showForm = false" class="btn-cancel">Batal</button>
        </div>
      </div>
    </div>

    <table class="tabel">
      <thead>
        <tr>
          <th>ID</th><th>Nama Peserta</th><th>L/P</th>
          <th>Alamat</th><th>No HP</th><th>Jurusan</th><th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in peserta" :key="p.id_peserta" >
          <td>{{ p.id_peserta }}</td>
          <td>{{ p.nm_peserta }}</td>
          <td>{{ p.jekel }}</td>
          <td>{{ p.alamat }}</td>
          <td>{{ p.no_hp }}</td>
          <td>{{ p.jurusan?.nm_jurusan }}</td>
          <td>
            <button @click="edit(p)" class="btn-edit">Edit</button>
            <button @click="hapus(p.id_peserta)" class="btn-del">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPeserta, createPeserta, updatePeserta, deletePeserta, getJurusan } from '../services/api'
import type { Peserta, Jurusan } from '../types'

const peserta = ref<Peserta[]>([])
const jurusanList = ref<Jurusan[]>([])
const showForm = ref(false)
const isEdit = ref(false)
const editId = ref(0)

const form = ref({ nm_peserta: '', jekel: '', alamat: '', no_hp: '', kd_jurusan: '' })

const fetchData = async () => {
  const [resPeserta, resJurusan] = await Promise.all([getPeserta(), getJurusan()])
  peserta.value = resPeserta.data
  jurusanList.value = resJurusan.data
}

const bukaFormTambah = () => {
  form.value = { nm_peserta: '', jekel: '', alamat: '', no_hp: '', kd_jurusan: '' }
  isEdit.value = false
  showForm.value = true
}

const simpan = async () => {
  if (!form.value.nm_peserta || !form.value.kd_jurusan || !form.value.jekel) {
    return alert('Harap lengkapi Nama, Jenis Kelamin, dan Jurusan!')
  }
  
  if (isEdit.value) {
    await updatePeserta(editId.value, form.value)
  } else {
    await createPeserta(form.value)
  }
  
  showForm.value = false
  fetchData()
}

const edit = (p: Peserta) => {
  editId.value = p.id_peserta
  form.value = { 
    nm_peserta: p.nm_peserta, jekel: p.jekel, 
    alamat: p.alamat, no_hp: p.no_hp, kd_jurusan: p.kd_jurusan 
  }
  isEdit.value = true
  showForm.value = true
}

const hapus = async (id: number) => {
  if (confirm('Yakin ingin menghapus data peserta ini?')) {
    await deletePeserta(id)
    fetchData()
  }
}

onMounted(fetchData)
</script>

<style scoped>
h1 { margin-bottom:16px; }
.btn-add  { background:#16a34a; color:white; padding:8px 16px; border:none; border-radius:6px; cursor:pointer; margin-bottom:16px; }
.btn-edit { background:#f59e0b; color:white; border:none; padding:4px 10px; border-radius:4px; cursor:pointer; margin-right:4px; }
.btn-del  { background:#ef4444; color:white; border:none; padding:4px 10px; border-radius:4px; cursor:pointer; }
.btn-save { background:#2563eb; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; }
.btn-cancel { background:#6b7280; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; margin-left:8px; }
.tabel  { width:100%; border-collapse:collapse; }
.tabel th, .tabel td { border:1px solid #ddd; padding:10px; text-align:left; }
.tabel th { background:#2563eb; color:white; }
.modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.5); display:flex; align-items:center; justify-content:center; }
.modal { background:white; padding:24px; border-radius:12px; width:400px; display:flex; flex-direction:column; gap:10px; }
.modal input, .modal select { padding:8px; border:1px solid #ccc; border-radius:6px; font-size: 1rem; }
.modal-actions { display:flex; justify-content:flex-end; margin-top: 10px; }
</style>