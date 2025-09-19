<script setup>
import { ref } from "vue"

const nombre = ref("")
const mensaje = ref("")

const registrar = () => {
  if (nombre.value.trim() === "") {
    mensaje.value = "El nombre es obligatorio"
  } else {
    mensaje.value = `Bienvenido, ${nombre.value}`
  }
}
</script>

<template>
  <v-container class="pa-6" max-width="400">
    <h2 class="text-h6 font-weight-bold mb-4">Registro</h2>

    <!-- Campo de texto con validación visual -->
    <v-text-field
      v-model="nombre"
      label="Ingresa tu nombre"
      outlined
      clearable
      :error="nombre.trim().length > 0 && nombre.trim().length < 3"
      :success="nombre.trim().length >= 3"
      :messages="
        nombre.trim().length > 0 && nombre.trim().length < 3
          ? ['El nombre debe tener al menos 3 caracteres']
          : []
      "
    />
    <!-- 
      v-text-field es el input de Vuetify.
      :error → activa estado de error (rojo) si el nombre tiene menos de 3 caracteres.
      :success → activa estado de éxito (verde) si tiene 3 o más.
      :messages → muestra un mensaje dinámico solo cuando hay error.
    -->

    <!-- Botón con deshabilitado dinámico -->
    <v-btn
      color="primary"
      class="mt-3"
      :disabled="nombre.trim().length < 3"
      @click="registrar"
    >
      Registrar
    </v-btn>
    <!-- 
      :disabled → deshabilita el botón mientras nombre tenga menos de 3 caracteres.
      Al hacer click ejecuta registrar().
    -->

    <!-- Mensaje de bienvenida -->
    <v-alert
      v-if="mensaje"
      type="success"
      variant="tonal"
      class="mt-4"
    >
      {{ mensaje }}
    </v-alert>
    <!-- v-if → solo se muestra si mensaje no está vacío -->
  </v-container>
</template>
