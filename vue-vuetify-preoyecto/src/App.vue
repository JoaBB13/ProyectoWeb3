<script setup>
import { useAuth } from '@/composables/useAuth.js'
const { usuario, logout } = useAuth()
</script>

<template>
  <v-app>
    <!-- Barra superior -->
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>Tienda</v-toolbar-title>
      <v-spacer></v-spacer>

      <!-- Menú visible solo si hay usuario -->
      <v-btn text to="/home" v-if="usuario">Inicio</v-btn>
      <v-btn text to="/productos" v-if="usuario">Productos</v-btn>
      <v-btn text to="/clientes" v-if="usuario">Clientes</v-btn>

      <!-- Mostrar email y botón de salir -->
      <span v-if="usuario" class="mr-2">{{ usuario }}</span>
      <v-btn v-if="usuario" text color="red" @click="logout">Salir</v-btn>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main>
      <v-container class="pa-4">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>





