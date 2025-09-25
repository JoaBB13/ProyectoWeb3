<script setup>
import { ref, onMounted } from 'vue'
import ListaProductos from "@/components/EJ2_ListaProducts.vue"
import Carrito from "@/components/EJ3_Carritominimo.vue"
import DetailProductView from "@/views/DetailProductView.vue"
import { productos as productosBase } from "@/data/productos"

// Estado global del carrito
const carrito = ref([])

// Lista base de productos
const productos = ref(productosBase)

// Función para agregar item al carrito
function agregarAlCarrito(id) {
  const item = carrito.value.find(i => i.id === id)
  if (item) {
    item.cantidad++
  } else {
    carrito.value.push({ id, cantidad: 1 })
  }
}

// Actualizar cantidad (+/-)
function actualizarCantidad({ id, delta }) {
  const item = carrito.value.find(i => i.id === id)
  if (!item) return
  item.cantidad += delta
  if (item.cantidad <= 0) {
    carrito.value = carrito.value.filter(i => i.id !== id)
  }
}

// Restaurar scroll al volver del detalle
onMounted(() => {
  const scrollY = sessionStorage.getItem('scrollProductos')
  if (scrollY) {
    window.scrollTo(0, parseInt(scrollY))
    sessionStorage.removeItem('scrollProductos')
  }
})
</script>

<template>
  <v-container class="py-6">
    <v-row>
      <!-- Columna lista de productos -->
      <v-col cols="12" md="7">
        <v-card outlined>
          <v-card-title>Listado de Productos</v-card-title>
          <v-card-text>
            <!-- Pasamos productos al componente hijo -->
            <ListaProductos
              :productos="productos"
              @add-to-cart="agregarAlCarrito"
            />
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Columna carrito -->
      <v-col cols="12" md="5">
        <v-card outlined>
          <v-card-title>Carrito</v-card-title>
          <v-card-text>
            <Carrito
              :carrito="carrito"
              :productos="productos"
              @actualizar-cantidad="actualizarCantidad"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
