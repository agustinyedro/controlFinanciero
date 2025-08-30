<template>
  <div v-if="themeStore.isHydrated">
    <select v-model="selectedTheme" @change="changeTheme">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="neutral-light">Neutral Light</option>
      <option value="green">Green</option>
      <option value="green-dark">Green Dark</option>
      <option value="blue">Blue</option>
      <option value="blue-dark">Blue Dark</option>
      <option value="orange">Orange</option>
      <option value="orange-dark">Orange Dark</option>
      <option value="pink">Pink</option>
      <option value="pink-dark">Pink Dark</option>
    </select>
  </div>
  <div v-else>Cargando tema...</div>
</template>

<script setup>
import { useThemeStore } from "~/stores/theme.store";

const themeStore = useThemeStore();
const selectedTheme = ref(themeStore.theme);

const changeTheme = () => {
  themeStore.setTheme(selectedTheme.value);
};
</script>
3. Plugin para inicializació
