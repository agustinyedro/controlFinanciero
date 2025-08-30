// data/themes.ts
import type { UITheme, ThemeName, ThemeMode } from "~/types";

export interface Theme {
  color: ThemeName;
  mode: ThemeMode;
}

export interface ThemeProviderState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
export const themes: UITheme[] = [
  {
    name: "neutral",
    label: "Neutral",
    color: "hsl(222.2 47.4% 11.2%)",
  },
  {
    name: "green",
    label: "Green",
    color: "hsl(142.1 76.2% 36.3%)",
  },
  {
    name: "blue",
    label: "Blue",
    color: "hsl(221.2 83.2% 53.3%)",
  },
  {
    name: "orange",
    label: "Orange",
    color: "hsl(24.6 95% 53.1%)",
  },
  {
    name: "pink",
    label: "Pink",
    color: "hsl(342.1 92.5% 57.8%)",
  },
];
