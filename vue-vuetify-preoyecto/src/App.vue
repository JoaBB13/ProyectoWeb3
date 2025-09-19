<!-- src/App.vue -->
<template>
  <v-app>
    <!-- Barra de navegación superior -->
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>Tienda</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text to="/" exact>
        Inicio
      </v-btn>
      <v-btn text to="/productos" exact>
        Productos
      </v-btn>
      <v-btn text to="/clientes" exact>
        Clientes
      </v-btn>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main>
      <v-container class="pa-4">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>



