export default defineNuxtPlugin(() => {
  // El store se auto-hidrata automáticamente
  // No necesitamos llamar a hydrate() manualmente
  const themeStore = useThemeStore();

  // Opcional: Sincronizar entre pestañas
  if (import.meta.client) {
    window.addEventListener("storage", (e) => {
      if (e.key === "app-theme" && e.newValue) {
        themeStore.setTheme(e.newValue);
      }
    });
  }
});
