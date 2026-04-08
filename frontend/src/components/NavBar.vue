<template>
  <nav class="navbar">
    <div class="brand">Lembaga Kursus</div>
    <div class="links">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/peserta">Data Peserta</RouterLink>
      <RouterLink to="/jurusan">Data Jurusan</RouterLink>
      <RouterLink to="/pendaftaran">Pendaftaran</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar { display:flex; justify-content:space-between; align-items:center; background:#2563eb; color:white; padding:12px 24px; }
.brand  { font-size:1.2rem; font-weight:bold; }
.links a { color:white; text-decoration:none; margin-left:16px; font-weight:500; }
.links a.router-link-active { border-bottom: 2px solid white; }
</style>