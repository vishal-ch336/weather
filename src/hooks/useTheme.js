import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

const THEME_STORAGE_KEY = 'weather.theme'

export function useTheme() {
  const [theme, setTheme] = useLocalStorage(THEME_STORAGE_KEY, 'dark')

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'))
  }

  return { theme, isDark: theme === 'dark', toggleTheme }
}

