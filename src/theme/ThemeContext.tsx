import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { getInitialTheme, storeTheme, type Theme } from './getInitialTheme'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  // Components never read the theme to style themselves: they use CSS
  // variables, and this attribute swaps the whole set at once.
  useLayoutEffect(() => {
    const root = document.documentElement
    // Change every colour in the same frame: transitions are off while the
    // new palette is applied (styles/motion.css) and back on right after.
    root.dataset.switching = ''
    root.dataset.theme = theme
    void getComputedStyle(root).color
    const frame = requestAnimationFrame(() => {
      delete root.dataset.switching
    })

    // The colour a phone browser gives its own bars: the top bar's colour.
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#162236' : '#1e3a5f')

    return () => {
      cancelAnimationFrame(frame)
      delete root.dataset.switching
    }
  }, [theme])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)
    setTheme(next)
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside <ThemeProvider>')
  return value
}
