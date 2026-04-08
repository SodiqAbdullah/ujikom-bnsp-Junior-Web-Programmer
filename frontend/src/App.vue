<template>
  <NavBar />
  <main style="padding: 24px; max-width: 1100px; margin: 0 auto;">
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

<style>
body {
  margin: 0;
}

@page {
  size: A4;
  margin: 12mm;
}

@media print {
  .navbar {
    display: none !important;
  }

  main {
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>
