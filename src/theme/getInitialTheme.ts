export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

/** The theme the visitor picked on an earlier visit, or null if they never toggled it. */
export function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    // Storage can be blocked (private mode, strict privacy settings).
    return null
  }
}

/** Remember the visitor's choice. Called every time they press the toggle. */
export function storeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Nothing to do: the choice simply will not survive a reload.
  }
}

/** True when the visitor's operating system is set to dark mode. */
export function systemPrefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/**
 * Decides which theme a visitor sees when the page first loads.
 *
 * A choice made with the toggle on an earlier visit always wins. A first-time
 * visitor gets whatever their operating system is set to.
 */
export function getInitialTheme(): Theme {
  const stored = readStoredTheme()
  if (stored) return stored
  return systemPrefersDark() ? 'dark' : 'light'
}
