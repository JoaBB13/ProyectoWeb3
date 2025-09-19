// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Vistas
import LoginView from '@/views/LoginView.vue'
import HomeView from '@/views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import DetailProductView from '@/views/DetailProductView.vue'
import ClientsView from '@/views/ClientsView.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: LoginView
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/productos',
    name: 'productos',
    component: ProductsView
  },
  {
    path: '/productos/:id',
    name: 'detalle-producto',
    component: DetailProductView,
    props: true
  },
  {
    path: '/clientes',
    name: 'clientes',
    component: ClientsView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router


