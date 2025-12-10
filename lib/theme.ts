// Theme switching utility for AuraStyle

export type Theme = 'light' | 'dark' | 'spring' | 'summer' | 'autumn' | 'winter' | 'high-contrast' | 'eco'

export function setTheme(theme: Theme) {
  if (typeof window !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('aurastyle-theme', theme)
  }
}

export function getTheme(): Theme {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('aurastyle-theme') as Theme
    return stored || 'light'
  }
  return 'light'
}

export function initTheme() {
  if (typeof window !== 'undefined') {
    const theme = getTheme()
    document.documentElement.setAttribute('data-theme', theme)
  }
}
