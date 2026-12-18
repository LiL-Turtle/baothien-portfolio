import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
const STORAGE_KEY = 'bt-theme'

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> }
}

function readStored(): Theme | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Explicit light/dark override persisted per viewer (`null` = follow the OS).
 * `toggle(origin)` flips the theme; when the browser supports the View
 * Transitions API, the new theme is revealed with a circular wave expanding
 * from `origin` (the toggle button) out across the whole page.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(() => readStored())

  useEffect(() => {
    const root = document.documentElement
    if (theme) root.setAttribute('data-theme', theme)
    else root.removeAttribute('data-theme')
  }, [theme])

  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const root = document.documentElement
    const attr = root.getAttribute('data-theme')
    const resolved: Theme = attr === 'dark' || attr === 'light' ? attr : systemTheme()
    const next: Theme = resolved === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore storage failures */
    }

    const apply = () => {
      root.setAttribute('data-theme', next)
      setTheme(next)
    }

    const doc = document as ViewTransitionDocument
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!origin || reduce || typeof doc.startViewTransition !== 'function') {
      apply()
      return
    }

    doc
      .startViewTransition(apply)
      .ready.then(() => {
        const { x, y } = origin
        const end = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        )
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`],
          },
          {
            duration: 580,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        /* transition not ready (e.g. interrupted) — theme already applied */
      })
  }, [])

  return { theme, toggle }
}
