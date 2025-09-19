<script setup>
import { ref } from 'vue'

const nombreCliente = ref('')
const mensaje = ref('')
const tipoMensaje = ref('') // success o error

function registrarCliente() {
  if (nombreCliente.value.trim() !== '') {
    mensaje.value = `Bienvenido ${nombreCliente.value}! Ahora estás registrado`
    tipoMensaje.value = 'success'
    console.log('Cliente registrado')
    nombreCliente.value = ''
  } else {
    mensaje.value = 'Por favor, ingrese su nombre'
    tipoMensaje.value = 'error'
  }
}
</script>

<template>
  <v-container class="pa-6" max-width="400">
    <v-card class="pa-4" elevation="3">
      <!-- Campo de texto -->
      <v-text-field
        v-model="nombreCliente"
        label="Ingrese nombre cliente"
        outlined
        clearable
        class="mb-4"
      />

      <!-- Botón -->
      <v-btn 
        @click="registrarCliente" 
        color="green" 
        variant="flat"
        block
      >
        Registrar
      </v-btn>

      <!-- Mensaje -->
      <v-alert
        v-if="mensaje"
        :type="tipoMensaje"
        class="mt-4"
        border="start"
        elevation="2"
      >
        {{ mensaje }}
      </v-alert>
    </v-card>
  </v-container>
</template>
