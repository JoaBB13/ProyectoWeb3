<!-- src/views/HomeView.vue -->
<template>
  <v-container class="pa-4" max-width="600">
    <v-card class="pa-4" outlined>
      <v-card-title class="text-h4 text-center">
        Bienvenido a la Tienda
      </v-card-title>

      <v-card-text class="text-center">
        <p>Explora nuestros productos y clientes.</p>
      </v-card-text>

      <v-card-actions class="justify-center">
        <v-btn color="primary" class="ma-2" to="/productos">
          Ver Productos
        </v-btn>
        <v-btn color="secondary" class="ma-2" to="/clientes">
          Clientes
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup></script>
