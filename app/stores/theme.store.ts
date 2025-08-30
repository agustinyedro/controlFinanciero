import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useThemeStore = defineStore("theme", () => {
  const currentTheme = ref("light");
  const _isHydrated = ref(false);

  // Guardar en localStorage
  const saveToLocalStorage = (theme: string) => {
    if (import.meta.client) {
      localStorage.setItem("app-theme", theme);
    }
  };

  // Cargar desde localStorage
  const loadFromLocalStorage = (): string | null => {
    if (import.meta.client) {
      return localStorage.getItem("app-theme");
    }
    return null;
  };

  // Guardar en SQLite (para cuando tengas Capacitor)
  const saveToSQLite = async (theme: string) => {
    console.log("Guardando tema en SQLite:", theme);
    // Aquí irá la lógica de SQLite
  };

  // Cargar desde SQLite
  const loadFromSQLite = async (): Promise<string | null> => {
    console.log("Cargando tema desde SQLite");
    return null;
  };

  const setTheme = async (themeName: string) => {
    currentTheme.value = themeName;

    // Guardar en localStorage inmediatamente
    saveToLocalStorage(themeName);

    // Guardar en SQLite (async)
    await saveToSQLite(themeName);

    // Aplicar el tema al documento
    if (import.meta.client) {
      document.documentElement.setAttribute("data-theme", themeName);
    }
  };

  // Hidratar el store al iniciar - MÉTODO PÚBLICO
  const hydrate = async () => {
    if (import.meta.client) {
      try {
        // Primero intentar cargar desde SQLite (cuando esté disponible)
        const sqliteTheme = await loadFromSQLite();

        if (sqliteTheme) {
          currentTheme.value = sqliteTheme;
        } else {
          // Fallback a localStorage
          const localTheme = loadFromLocalStorage();
          if (localTheme) {
            currentTheme.value = localTheme;
          }
        }

        // Aplicar el tema al documento
        document.documentElement.setAttribute("data-theme", currentTheme.value);
      } catch (error) {
        console.error("Error hydrating theme:", error);
        // Fallback al tema por defecto
        currentTheme.value = "light";
      } finally {
        _isHydrated.value = true;
      }
    }
  };

  // Auto-hidratación cuando el store se crea
  if (import.meta.client) {
    hydrate();
  }

  const theme = computed(() => currentTheme.value);
  const isHydrated = computed(() => _isHydrated.value);

  return {
    currentTheme,
    setTheme,
    theme,
    isHydrated,
    hydrate, // ¡EXPORTAR el método hydrate!
  };
});
