import type { MouseEvent } from 'react'

/**
 * onMouseMove handler that writes the cursor position (relative to the element)
 * into `--mx` / `--my` custom properties. A CSS radial-gradient overlay reads
 * them to paint a soft spotlight that follows the pointer across a card.
 */
export function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
