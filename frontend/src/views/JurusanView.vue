
<template>
  <div>
    <h1>Data Jurusan</h1>
    <button @click="showForm = true; isEdit = false; resetForm()" class="btn-add">+ Tambah Jurusan</button>

    <div v-if="showForm" class="modal-overlay">
      <div class="modal">
        <h2>{{ isEdit ? 'Edit' : 'Tambah' }} Jurusan</h2>
        <input v-model="form.kd_jurusan" placeholder="Kode Jurusan" :disabled="isEdit" />
        <input v-model="form.nm_jurusan" placeholder="Nama Jurusan" />
        <input v-model="form.durasi"     placeholder="Durasi (contoh: 3 Bulan)" />
        <input v-model.number="form.biaya" type="number" placeholder="Biaya" />
        <div class="modal-actions">
          <button @click="simpan" class="btn-save">Simpan</button>
          <button @click="showForm = false" class="btn-cancel">Batal</button>
        </div>
      </div>
    </div>

    <table class="tabel">
      <thead><tr><th>Kode</th><th>Nama Jurusan</th><th>Durasi</th><th>Biaya</th><th>Aksi</th></tr></thead>
      <tbody>
        <tr v-for="j in jurusan" :key="j.kd_jurusan">
          <td>{{ j.kd_jurusan }}</td><td>{{ j.nm_jurusan }}</td><td>{{ j.durasi }}</td><td>Rp {{ j.biaya.toLocaleString('id-ID') }}</td>
          <td>
            <button @click="edit(j)" class="btn-edit">Edit</button>
            <button @click="hapus(j.kd_jurusan)" class="btn-del">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getJurusan, createJurusan, updateJurusan, deleteJurusan } from '../services/api'
import type { Jurusan } from '../types'

const jurusan = ref<Jurusan[]>([]); const showForm = ref(false); const isEdit = ref(false)
const form = ref({ kd_jurusan: '', nm_jurusan: '', durasi: '', biaya: 0 })

const fetchData = async () => { const r = await getJurusan(); jurusan.value = r.data }
const resetForm = () => { form.value = { kd_jurusan: '', nm_jurusan: '', durasi: '', biaya: 0 } }

const simpan = async () => {
  if (!form.value.kd_jurusan || !form.value.nm_jurusan) return alert('Isi semua field!')
  isEdit.value ? await updateJurusan(form.value.kd_jurusan, form.value) : await createJurusan(form.value)
  showForm.value = false; fetchData()
}
const edit = (j: Jurusan) => { form.value = { ...j }; isEdit.value = true; showForm.value = true }
const hapus = async (kd: string) => { if (confirm('Yakin hapus?')) { await deleteJurusan(kd); fetchData() } }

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
.modal input { padding:8px; border:1px solid #ccc; border-radius:6px; }
.modal-actions { display:flex; justify-content:flex-end; }
</style>