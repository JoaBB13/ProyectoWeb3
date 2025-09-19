<script setup>
import { ref } from "vue";
import ListaProductos from "@/components/EJ2_ListaProducts.vue";
import Carrito from "@/components/EJ3_Carritominimo.vue";

// Estado global del carrito
const carrito = ref([]);

// Lista base de productos
const productos = ref([
  { id: 1, nombre: "Sillon", precio: 300, stock: 5 },
  { id: 2, nombre: "Mesa", precio: 200, stock: 7 },
  { id: 3, nombre: "Silla", precio: 100, stock: 12 },
]);

// Función para agregar item al carrito
function agregarAlCarrito(id) {
  const item = carrito.value.find((i) => i.id === id);
  if (item) {
    item.cantidad++;
  } else {
    carrito.value.push({ id, cantidad: 1 });
  }
}

// Actualizar cantidad (+/-)
function actualizarCantidad({ id, delta }) {
  const item = carrito.value.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito.value = carrito.value.filter((i) => i.id !== id);
  }
}
</script>

<template>
  <v-container class="py-6">
    <v-row>
      <!-- Columna lista de productos -->
      <v-col cols="12" md="7">
        <v-card outlined>
          <v-card-title>Listado de Productos</v-card-title>
          <v-card-text>
            <ListaProductos @add-to-cart="agregarAlCarrito" />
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
