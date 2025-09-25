<script setup>
import { useRouter, useRoute } from "vue-router"
import { productos } from "@/data/productos"

const router = useRouter()
const route = useRoute()

// Obtenemos el producto según el id de la ruta
const producto = productos.find(p => p.id === parseInt(route.params.id))

function volver() {
  router.push("/productos")
}
</script>

<template>
  <v-container class="pa-4" max-width="600">
    <v-card>
      <v-card-title class="text-h5">
        Detalle del Producto
      </v-card-title>

      <v-card-text>
        <v-alert v-if="!producto" type="error" border="left" colored-border>
          Producto no encontrado
        </v-alert>

        <div v-else>
          <p><strong>Nombre:</strong> {{ producto.nombre }}</p>
          <p><strong>Precio:</strong> ${{ producto.precio }}</p>
          <p><strong>Stock:</strong> {{ producto.stock }}</p>
        </div>
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" @click="volver">
          Volver a Productos
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
