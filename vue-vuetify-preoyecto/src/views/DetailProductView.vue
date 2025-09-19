<!-- src/views/DetailProductView.vue -->
<template>
  <v-container class="pa-4" max-width="600">
    <v-card>
      <v-card-title class="text-h5">
        Detalle del Producto
      </v-card-title>

      <v-card-text>
        <v-alert type="info" border="left" colored-border>
          Aquí se mostrará la información del producto seleccionado.
        </v-alert>
        <!-- En el futuro, podés reemplazar esto con datos reales usando props o route params -->
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" @click="volver">
          Volver a Productos
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function volver() {
  router.push('/productos') // Navega de vuelta a la lista de productos
}
</script>
