<template>
  <slot />
</template>

<script setup lang="ts">
import { ref, computed, provide, watch } from "vue";
import type { Theme, ThemeProviderState } from "~/types/themes";

const props = withDefaults(
  defineProps<{
    defaultTheme?: Theme;
    storageKey?: string;
  }>(),
  {
    defaultTheme: () => ({ color: "neutral", mode: "light" }),
    storageKey: "ecotrack-theme",
  }
);

// Estado reactivo del tema
const theme = ref<Theme>(props.defaultTheme);

// Cargar tema desde localStorage al inicializar
if (import.meta.client) {
  try {
    const savedTheme = localStorage.getItem(props.storageKey);
    if (savedTheme) {
      theme.value = JSON.parse(savedTheme);
    }
  } catch (error) {
    console.error("Failed to parse theme from localStorage", error);
  }
}

// Aplicar el tema al documento
watch(
  theme,
  (newTheme) => {
    if (import.meta.client) {
      const root = document.documentElement;
      let themeName = "";

      if (newTheme.color === "neutral" && newTheme.mode === "dark") {
        themeName = "dark";
      } else if (newTheme.color === "neutral" && newTheme.mode === "light") {
        themeName = "neutral-light";
      } else {
        themeName = `${newTheme.color}${
          newTheme.mode === "dark" ? "-dark" : ""
        }`;
      }

      root.setAttribute("data-theme", themeName);
    }
  },
  { immediate: true }
);

// Función para establecer nuevo tema
const setTheme = (newTheme: Theme) => {
  if (import.meta.client) {
    try {
      localStorage.setItem(props.storageKey, JSON.stringify(newTheme));
    } catch (error) {
      console.error("Failed to save theme to localStorage", error);
    }
  }
  theme.value = newTheme;
};

// Valor que se provee al contexto
const providerValue = computed<ThemeProviderState>(() => ({
  theme: theme.value,
  setTheme,
}));

// Crear y proveer el contexto
const ThemeProviderContext = Symbol(
  "ThemeProviderContext"
) as InjectionKey<ThemeProviderState>;
provide(ThemeProviderContext, providerValue.value);
</script>
