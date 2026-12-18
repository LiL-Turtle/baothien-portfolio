import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'

/**
 * Fades + lifts its children into place the first time they scroll into view.
 * `delay` (ms) staggers siblings. Honors prefers-reduced-motion via CSS, where
 * `.reveal` collapses to a no-op and content shows immediately.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal${inView ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
