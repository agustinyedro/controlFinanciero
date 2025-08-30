import { inject } from "vue";
import type { ThemeProviderState } from "~/types/themes";

// Definir la clave de inyección
export const ThemeProviderContext = Symbol(
  "ThemeProviderContext"
) as InjectionKey<ThemeProviderState>;

export const useTheme = () => {
  const context = inject(ThemeProviderContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
