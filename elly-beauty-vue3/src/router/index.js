import { createRouter, createWebHashHistory } from 'vue-router'

const rutas = [
  {
    path: '/',
    name: 'inicio',
    component: () => import('../views/InicioView.vue')
  },
  {
    path: '/productos',
    name: 'productos',
    component: () => import('../views/ProductosView.vue')
  },
  {
    path: '/acerca-de',
    name: 'acerca-de',
    component: () => import('../views/AcercaView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: rutas
})

export default router