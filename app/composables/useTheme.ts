import { onMounted, onUnmounted } from 'vue'

type Theme = 'light' | 'dark'

const storageKey = 'web.theme.0'

export function useTheme() {
  const theme = useState<Theme>('site-theme', () => 'light')
  let systemTheme: MediaQueryList | undefined
  let hasSavedPreference = false

  const applyTheme = (nextTheme: Theme) => {
    theme.value = nextTheme
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
    document.documentElement.classList.toggle('light', nextTheme === 'light')
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'dark' ? '#070b1a' : '#f7f8f5'
    )
  }

  const handleSystemThemeChange = (event: MediaQueryListEvent) => {
    if (!hasSavedPreference) applyTheme(event.matches ? 'dark' : 'light')
  }

  onMounted(() => {
    const savedTheme = localStorage.getItem(storageKey)
    systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      hasSavedPreference = true
      applyTheme(savedTheme)
    } else {
      applyTheme(systemTheme.matches ? 'dark' : 'light')
    }
    systemTheme.addEventListener('change', handleSystemThemeChange)
  })

  onUnmounted(() => {
    systemTheme?.removeEventListener('change', handleSystemThemeChange)
  })

  const toggleTheme = () => {
    hasSavedPreference = true
    const nextTheme = theme.value === 'light' ? 'dark' : 'light'
    localStorage.setItem(storageKey, nextTheme)
    applyTheme(nextTheme)
  }

  return { theme, toggleTheme }
}
