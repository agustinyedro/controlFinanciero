<template>
  <ThemeProvider>
    <EcoTrackApp>
      <slot />
    </EcoTrackApp>
    <Toaster />
  </ThemeProvider>
</template>

<script setup>
// Nuxt importa automáticamente los componentes
</script>

<style>
/* Estilos globales se cargan en assets/css/main.css */
</style>
