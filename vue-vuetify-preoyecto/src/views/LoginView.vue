<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

function login() {
  if (email.value === 'usuario@demo.com' && password.value === '1234') {
    router.push('/home') // redirige a HomeView
  } else {
    error.value = 'Usuario o contraseña incorrectos'
  }
}
</script>

<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="6" md="4">
        <v-card>
          <v-card-title class="text-h5">Iniciar sesión</v-card-title>
          <v-card-text>
            <v-text-field v-model="email" label="Email" outlined />
            <v-text-field v-model="password" type="password" label="Contraseña" outlined />
            <p v-if="error" style="color: red;">{{ error }}</p>
          </v-card-text>
          <v-card-actions>
            <v-btn color="primary" block @click="login">Entrar</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
