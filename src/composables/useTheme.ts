import { computed } from 'vue'

const availableThemes = [
  { id: 'light-default', name: 'Claro (Defecto)' },
  { id: 'light-mint', name: 'Claro (Menta)' },
  { id: 'dark-default', name: 'Oscuro (Defecto)' },
  { id: 'dark-dracula', name: 'Oscuro (Dracula)' },
]

export function useTheme() {
  const colorMode = useColorMode()

  const currentTheme = computed({
    get: () => colorMode.value,
    set: (val) => {
      colorMode.preference = val
    }
  })

  // Init is handled by colorMode module automatically
  const initTheme = () => {
    // No-op, left for compatibility if needed
  }

  const setTheme = (theme: string) => {
    colorMode.preference = theme
  }

  return {
    currentTheme,
    setTheme,
    initTheme,
    availableThemes
  }
}
