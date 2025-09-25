// src/composables/useAuth.js
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// Estado global del usuario, persistente en localStorage
const usuario = ref(localStorage.getItem('usuario') || null)

export function useAuth() {
  const router = useRouter()

  // Login mock
  function login(email, password) {
    if (email === 'usuario@demo.com' && password === '123456') {
      usuario.value = email
      localStorage.setItem('usuario', email)
      router.push('/home') // redirige a home
      return true
    }
    return false
  }

  // Logout
  function logout() {
    usuario.value = null
    localStorage.removeItem('usuario')
    router.push('/') // redirige a login
  }

  // Comprobar si está logueado
  function isLogged() {
    return Boolean(usuario.value)
  }

  return { usuario, login, logout, isLogged }
}
