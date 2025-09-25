<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/*
  Recibe la lista desde el padre
  El padre debe pasar :productos="productos"
*/
const props = defineProps({
  productos: {
    type: Array,
    required: true
  }
})

// Emitimos eventos al padre
const emit = defineEmits(['add-to-cart'])

// Estado local: input de búsqueda
const busqueda = ref('')

// Computed para filtrar productos (case-insensitive)
const productosFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  if (!texto) return props.productos
  return props.productos.filter(p => p.nombre.toLowerCase().includes(texto))
})

// Función auxiliar: emitir al padre que se quiere agregar este producto
function onAgregar(id) {
  emit('add-to-cart', id)
}

// Función para navegar al detalle con scroll guardado
function irDetalle(id) {
  sessionStorage.setItem('scrollProductos', window.scrollY)
  router.push(`/productos/${id}`)
}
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

    <!-- Estado vacío -->
    <v-alert v-if="productosFiltrados.length === 0" type="error" class="mb-4">
      No se encontraron productos.
    </v-alert>

    <!-- Listado -->
    <v-list dense>
      <v-list-item
        v-for="producto in productosFiltrados"
        :key="producto.id"
        class="mb-2"
      >
        <v-list-item-content>
          <v-list-item-title>
            <strong>{{ producto.nombre }}</strong> — ${{ producto.precio }}
          </v-list-item-title>
          <v-list-item-subtitle>
            <v-chip :color="producto.stock === 0 ? 'red' : 'green'" text-color="white" size="small">
              {{ producto.stock === 0 ? 'Sin stock' : `Stock: ${producto.stock}` }}
            </v-chip>
          </v-list-item-subtitle>
        </v-list-item-content>

        <v-list-item-action>
          <!-- Navegar al detalle -->
          <v-btn icon @click="irDetalle(producto.id)" title="Ver detalle">
            <v-icon>mdi-eye</v-icon>
          </v-btn>

          <!-- Botón que EMITE al padre -->
          <v-btn
            :disabled="producto.stock === 0"
            color="green"
            small
            @click="onAgregar(producto.id)"
          >
            Agregar
          </v-btn>
        </v-list-item-action>
      </v-list-item>
    </v-list>
  </v-container>
</template>

