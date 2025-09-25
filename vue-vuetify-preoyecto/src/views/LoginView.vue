<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '@/composables/useAuth.js'

const email = ref('')
const password = ref('')
const error = ref('')
const cargando = ref(false)

const { login } = useAuth()

// Formulario válido: email no vacío + password ≥ 6
const formularioValido = computed(() => {
  return email.value.trim() !== '' && password.value.length >= 6
})

function handleLogin() {
  error.value = ''
  if (!formularioValido.value) return
  cargando.value = true

  // Simular retardo para UX (spinner)
  setTimeout(() => {
    const ok = login(email.value, password.value)
    if (!ok) {
      error.value = 'Usuario o contraseña incorrectos'
    }
    cargando.value = false
  }, 100) // 100ms, casi instantáneo
}
</script>

<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="6" md="4">
        <v-card class="pa-6" elevation="5" shaped>
          <v-card-title class="text-h5">Iniciar sesión</v-card-title>
          <v-card-text>
            <v-text-field
              v-model="email"
              label="Email"
              outlined
              required
            />
            <v-text-field
              v-model="password"
              label="Contraseña"
              type="password"
              outlined
              required
            />
            <v-alert v-if="error" type="error" dense>{{ error }}</v-alert>
          </v-card-text>
          <v-card-actions>
            <v-btn
              :disabled="!formularioValido || cargando"
              color="primary"
              block
              @click="handleLogin"
            >
              <v-progress-circular
                v-if="cargando"
                indeterminate
                size="18"
                color="white"
                class="mr-2"
              ></v-progress-circular>
              Entrar
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>




