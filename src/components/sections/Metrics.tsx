import { useEffect, useState } from 'react'
import type { MetricIcon } from '@/types'
import { useInView } from '@/hooks/useInView'
import { useContent } from '@/i18n'

/** Animates 0 → value once the number scrolls into view (instant if reduced-motion). */
function CountUp({ value, duration = 1100 }: { value: number; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * value)) // easeOutCubic
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return <span ref={ref}>{n}</span>
}

function Icon({ name }: { name: MetricIcon }) {
  switch (name) {
    case 'commit':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M3 12h6M15 12h6" />
        </svg>
      )
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      )
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      )
    case 'box':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" />
          <path d="M3.3 7.3 12 12l8.7-4.7M12 22V12" />
        </svg>
      )
    default:
      return null
  }
}

export function Metrics() {
  const { metrics, ui } = useContent()
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section className="metrics" aria-label={ui.metricsAria}>
      <div className="wrap">
        <div className={`grid reveal${inView ? ' in' : ''}`} ref={ref}>
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="mi">
                <Icon name={m.icon} />
              </div>
              <div className="num">
                <CountUp value={parseInt(m.value, 10)} />
                {m.suffix && <span className="suffix">{m.suffix}</span>}
              </div>
              <div className="lbl">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
