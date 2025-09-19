<script setup>
import { ref, computed } from "vue"

// Lista de productos
const productos = ref([
  { id: 1, nombre: "Sillon", precio: 300, stock: 5 },
  { id: 2, nombre: "Mesa", precio: 200, stock: 7 },
  { id: 3, nombre: "Silla", precio: 100, stock: 12 },
])

// Estado del input de búsqueda
const busqueda = ref("")

// Computed para filtrar productos por búsqueda
const productosFiltrados = computed(() => {
  // En el caso de la búsqueda en la lista, el computed funciona como un filtro dinámico que se actualiza automáticamente cada vez que el usuario escribe algo en el campo de búsqueda o cuando cambia la lista de productos.
  const texto = busqueda.value.toLowerCase()
  return productos.value.filter((p) =>
    p.nombre.toLowerCase().includes(texto)
  )
})

// Función para emitir evento al agregar al carrito
function agregarAlCarrito(id) {
  alert(`Producto con ID ${id} agregado al carrito`)
}

// Emitir evento hacia el componente padre
const emit = defineEmits(["add-to-cart"])
</script>

<template>
  <v-container class="pa-6" max-width="500">
    <h2 class="mb-4">Listado de productos</h2>

    <!-- Input de búsqueda -->
    <v-text-field
      v-model="busqueda"
      label="Buscar producto..."
      outlined
      clearable
      class="mb-4"
    />
    <!-- Conecta el valor del input con la variable busqueda de la parte lógica (script). -->

    <!-- Estado vacío -->
    <v-alert
      v-if="productosFiltrados.length === 0"
      type="error"
      class="mb-4"
    >
      No se encontraron productos.
    </v-alert>
    <!-- Usa v-if para mostrar el mensaje solo si no hay productos que coincidan con el filtro. -->

    <!-- Listado de productos -->
    <v-list lines="two" class="bg-grey-lighten-5 rounded-lg">
      <v-list-item
        v-for="producto in productosFiltrados"
        :key="producto.id"
        class="mb-2"
      >
        <!-- v-for="producto in productosFiltrados" Recorre cada producto filtrado y genera un <v-list-item> dinámico.
        :key="producto.id" Asigna una clave única para que Vue identifique correctamente cada elemento. -->

        <v-list-item-title>
          <strong>{{ producto.nombre }}</strong> - ${{ producto.precio }}
        </v-list-item-title>
        <!-- Muestra en negrita el nombre del producto y el precio del producto. -->

        <v-list-item-subtitle>
          <v-chip
            :color="producto.stock === 0 ? 'red' : 'green'"
            text-color="white"
            size="small"
          >
            {{ producto.stock === 0 ? "Sin stock" : `Stock: ${producto.stock}` }}
          </v-chip>
        </v-list-item-subtitle>
        <!-- Usa un <v-chip> en vez de span con estilo dinámico:
        Rojo si stock === 0.
        Verde si hay stock disponible.
        Texto dinámico:
        Si stock === 0, muestra "Sin stock".
        Si hay stock, muestra el número de unidades. -->

        <template #append>
          <v-btn
            :disabled="producto.stock === 0"
            color="green"
            variant="flat"
            size="small"
            @click="$emit('add-to-cart', producto.id)"
          >
            Agregar al carrito
          </v-btn>
        </template>
        <!-- Emite al componente padre un evento llamado "add-to-cart".
        Le pasa el id del producto como dato para que el padre sepa qué producto agregar al carrito. -->
      </v-list-item>
    </v-list>
  </v-container>
</template>
