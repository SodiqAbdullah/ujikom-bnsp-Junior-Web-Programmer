import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',              name: 'home',        component: HomeView },
    { path: '/peserta',       name: 'peserta',     component: () => import('../views/PesertaView.vue') },
    { path: '/jurusan',       name: 'jurusan',     component: () => import('../views/JurusanView.vue') },
    { path: '/pendaftaran',   name: 'pendaftaran', component: () => import('../views/PendaftaranView.vue') },
  ],
})
export default router