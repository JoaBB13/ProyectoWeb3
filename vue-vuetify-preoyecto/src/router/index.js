import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import HomeView from '@/views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import DetailProductView from '@/views/DetailProductView.vue'
import ClientsView from '@/views/ClientsView.vue'

// composable de autenticación
import { useAuth } from '@/composables/useAuth.js'

const routes = [
  { path: '/', name: 'login', component: LoginView },
  { path: '/home', name: 'home', component: HomeView, meta: { requiresAuth: true } },
  { path: '/productos', name: 'productos', component: ProductsView, meta: { requiresAuth: true } },
  { path: '/productos/:id', name: 'detalle-producto', component: DetailProductView, props: true, meta: { requiresAuth: true } },
  { path: '/clientes', name: 'clientes', component: ClientsView, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Guardia global: protege rutas que requieren auth
router.beforeEach((to, from, next) => {
  const { isLogged } = useAuth()
  
  if (to.meta.requiresAuth && !isLogged()) {
    next('/') // Redirige al login si no está autenticado
  } else if (to.name === 'login' && isLogged()) {
    next('/home') // Evita volver a login si ya hay sesión
  } else {
    next()
  }
})

export default router
