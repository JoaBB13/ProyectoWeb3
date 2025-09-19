<script setup>
import { ref, computed } from "vue"

// Props: el padre nos pasa el carrito y los productos
const props = defineProps({
  carrito: Array,
  productos: Array,
})
// defineProps declara que este componente recibe dos props del padre: carrito y productos.
// En script setup props es reactivo: si el padre cambia carrito o productos, Vue lo detecta.

// Emitimos eventos al padre
const emit = defineEmits(["actualizar-cantidad"])
// Declara que el componente puede emitir el evento actualizar-cantidad al padre.
// emit(...) se usa para pedir al padre que haga cambios (no modifiques props directamente en el hijo).

// Función para obtener info del producto original
function getProductoInfo(id) {
  return props.productos.find((p) => p.id === id)
}
// Función utilitaria que busca en la lista productos el objeto cuyo id coincida.
// Devuelve el objeto producto (o undefined si no lo encuentra).

// Total general con computed
const total = computed(() => {
  return props.carrito.reduce((acc, item) => {
    const producto = getProductoInfo(item.id)
    return acc + producto.precio * item.cantidad
  }, 0)
})
// total es una propiedad computada que:
// Recorre (reduce) cada item del carrito.
// Para cada item obtiene el producto correspondiente y suma precio * cantidad al acumulador acc.
// acc(acumulador) inicia en 0 y devuelve el total final.
// Al usar props.carrito y props.productos dentro del computed, Vue sabrá recalcular total cuando cualquiera de esos cambie.
</script>

<template>
  <v-container class="pa-6" max-width="500">
    <h2 class="mb-4">Carrito</h2>

    <!-- Mensaje si está vacío -->
    <v-alert
      v-if="props.carrito.length === 0"
      type="warning"
      border="start"
      variant="tonal"
      class="mb-4"
    >
      El carrito está vacío.
    </v-alert>
    <!-- v-if se muestra solo si el carrito está vacío -->

    <!-- Listado de productos -->
    <v-list v-else class="bg-grey-lighten-5 rounded-lg">
      <v-list-item
        v-for="item in props.carrito"
        :key="item.id"
        class="mb-3"
      >
        <!-- v-for recorre todos los productos en el carrito
             :key asegura que Vue identifique cada ítem -->

        <v-card class="w-100 pa-3" elevation="2">
          <v-card-title>
            <strong>{{ getProductoInfo(item.id).nombre }}</strong>
          </v-card-title>

          <v-card-subtitle>
            ${{ getProductoInfo(item.id).precio }} - Cantidad: {{ item.cantidad }}
          </v-card-subtitle>

          <v-card-text>
            Subtotal: ${{ getProductoInfo(item.id).precio * item.cantidad }}
          </v-card-text>
          <!-- Muestra el precio unitario, la cantidad y el subtotal de cada ítem -->

          <!-- Controles -->
          <v-card-actions>
            <v-btn
              color="red"
              variant="tonal"
              size="small"
              @click="emit('actualizar-cantidad', { id: item.id, delta: -1 })"
            >
              −
            </v-btn>
            <v-btn
              color="green"
              variant="tonal"
              size="small"
              class="ml-2"
              @click="emit('actualizar-cantidad', { id: item.id, delta: +1 })"
            >
              +
            </v-btn>
          </v-card-actions>
          <!-- Los botones emiten { id, delta } al padre para que actualice el carrito -->
        </v-card>
      </v-list-item>
    </v-list>

    <!-- Total -->
    <v-alert
      v-if="props.carrito.length > 0"
      type="success"
      variant="tonal"
      class="mt-4"
    >
      <strong>Total: ${{ total }}</strong>
    </v-alert>
  </v-container>
</template>
