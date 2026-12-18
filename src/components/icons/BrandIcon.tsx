import type { TechKey } from '../../types'

/** CSS color token per technology, for the `style={{ color }}` on the chip. */
export const brandColor: Record<TechKey, string> = {
  react: 'var(--react)',
  ts: 'var(--ts)',
  next: 'var(--next)',
  spring: 'var(--spring)',
  java: 'var(--java)',
}

/** Human-readable name per technology, shown in logo tooltips. */
export const techName: Record<TechKey, string> = {
  react: 'React',
  ts: 'TypeScript',
  next: 'Next.js',
  spring: 'Spring Boot',
  java: 'Java',
}

/** Monochrome brand glyphs drawn with `currentColor` so the parent sets hue. */
export function BrandIcon({ name }: { name: TechKey }) {
  switch (name) {
    case 'react':
      return (
        <svg viewBox="-11.5 -10.23 23 20.46" aria-hidden="true">
          <circle r="2.05" fill="currentColor" />
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      )
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="currentColor" />
          <text
            x="12.5"
            y="17"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="11"
            fontWeight="700"
            fill="#fff"
          >
            TS
          </text>
        </svg>
      )
    case 'next':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path
            d="M8 8v8M8 8l8.5 10.5M16.2 8v6.5"
            stroke="var(--surface)"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'spring':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.5C7.6 5.3 4.8 9 4.8 13.1a7.2 7.2 0 0 0 14.4.2c0-1.9-.8-3.7-1.9-5 .9 3.8-1.9 6.5-5.6 6.5 2.8-1.9 3.6-4.6 2.6-7.5-1 1.9-2.9 2.9-4.9 3.9 1-3 2-6-1.4-8.7Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'java':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M5.5 11h9.5v3.4a3.6 3.6 0 0 1-3.6 3.6H9.1a3.6 3.6 0 0 1-3.6-3.6V11Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M15 11.6h1.9a2 2 0 0 1 0 4H15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9 3.2c-1.1 1.2 0 2.1 0 3.2M12 3.2c-1.1 1.2 0 2.1 0 3.2M6 20h9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}
