import { Fragment, type ReactNode } from 'react'

/**
 * Renders a plain string with lightweight **bold** markers as React nodes.
 * `"a **b** c"` -> ["a ", <strong>b</strong>, " c"]. Keeps content as data
 * instead of embedding markup in the content file.
 */
export function renderRich(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
