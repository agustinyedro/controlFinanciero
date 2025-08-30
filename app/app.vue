<template>
  <Default />
  <div>
    <h1 class="text-3xl font-bold underline">Hello world!</h1>
  </div>
</template>
<script setup>
import Default from "./layouts/default.vue";

// Aplicar el tema por defecto al cargar
const themeStore = useThemeStore();

onMounted(() => {
  themeStore.setTheme(themeStore.theme);
});
</script>
