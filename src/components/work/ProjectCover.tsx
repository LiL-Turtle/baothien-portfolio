import type { CoverVariant, TechKey } from '@/types'
import { TechGlyph } from '@/components/ui'

const monogram: Record<CoverVariant, string> = { caris: 'C', vis: 'V', hrm: 'H' }

function Motif({ variant }: { variant: CoverVariant }) {
  switch (variant) {
    case 'caris':
      // Ledger / accounting grid
      return (
        <svg className="motif" viewBox="0 0 120 80" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="2" opacity=".35">
            <line x1="10" y1="16" x2="110" y2="16" />
            <line x1="10" y1="34" x2="110" y2="34" />
            <line x1="10" y1="52" x2="110" y2="52" />
            <line x1="10" y1="70" x2="110" y2="70" />
          </g>
          <g fill="currentColor">
            <rect x="10" y="22" width="40" height="8" rx="2" opacity=".55" />
            <rect x="70" y="22" width="40" height="8" rx="2" opacity=".85" />
            <rect x="10" y="40" width="54" height="8" rx="2" opacity=".55" />
            <rect x="82" y="40" width="28" height="8" rx="2" opacity=".85" />
            <rect x="10" y="58" width="32" height="8" rx="2" opacity=".55" />
            <rect x="74" y="58" width="36" height="8" rx="2" opacity=".85" />
          </g>
        </svg>
      )
    case 'vis':
      // Route with nodes + warehouse boxes
      return (
        <svg className="motif" viewBox="0 0 120 80" fill="none" aria-hidden="true">
          <path
            d="M14 60 L44 60 L60 34 L88 34 L106 18"
            stroke="currentColor"
            strokeWidth="2.5"
            opacity=".55"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 7"
          />
          <g fill="currentColor">
            <circle cx="14" cy="60" r="4" />
            <circle cx="60" cy="34" r="4" opacity=".8" />
            <circle cx="106" cy="18" r="5" />
          </g>
          <g stroke="currentColor" strokeWidth="2" opacity=".75" fill="none">
            <rect x="30" y="46" width="18" height="18" rx="2" />
            <rect x="76" y="20" width="18" height="18" rx="2" />
          </g>
          <path d="M30 52h18M76 26h18" stroke="currentColor" strokeWidth="2" opacity=".5" />
        </svg>
      )
    case 'hrm':
      // Org chart / people
      return (
        <svg className="motif" viewBox="0 0 120 80" fill="none" aria-hidden="true">
          <path d="M60 26V40M60 40H32V52M60 40H88V52" stroke="currentColor" strokeWidth="2" opacity=".5" />
          <g>
            <circle cx="60" cy="20" r="9" fill="currentColor" opacity=".85" />
            <circle cx="32" cy="60" r="9" fill="currentColor" opacity=".55" />
            <circle cx="88" cy="60" r="9" fill="currentColor" opacity=".55" />
          </g>
          <g fill="var(--surface)">
            <circle cx="60" cy="17" r="2.6" />
            <circle cx="32" cy="57" r="2.6" />
            <circle cx="88" cy="57" r="2.6" />
          </g>
          <g stroke="var(--surface)" strokeWidth="1.6" fill="none">
            <path d="M55 25a5 5 0 0 1 10 0" />
            <path d="M27 65a5 5 0 0 1 10 0" />
            <path d="M83 65a5 5 0 0 1 10 0" />
          </g>
        </svg>
      )
    default:
      return null
  }
}

export function ProjectCover({
  variant,
  badge,
  tech,
}: {
  variant: CoverVariant
  badge: string
  tech: TechKey[]
}) {
  return (
    <div className={`p-cover cover-${variant}`}>
      <div className="p-mono">{monogram[variant]}</div>
      <Motif variant={variant} />
      <div className="cover-tech">
        {tech.map((t) => (
          <TechGlyph key={t} name={t} />
        ))}
      </div>
      <span className="cover-badge">{badge}</span>
    </div>
  )
}
