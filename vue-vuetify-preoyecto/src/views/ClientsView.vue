<script setup>
import EJ4ValidacionRegistro from "@/components/EJ4_ValidacionRegistro.vue"
</script>

<template>
  <v-container class="py-8" max-width="600">
    <!-- Título -->
    <h1 class="text-h5 font-weight-bold mb-6">
      Registro de Clientes
    </h1>

    <!-- Tarjeta con el formulario -->
    <v-card outlined class="pa-6">
      <EJ4ValidacionRegistro />
    </v-card>
  </v-container>
</template>
