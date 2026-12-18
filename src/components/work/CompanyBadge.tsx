import type { Company } from '@/types'
import { FramedImage } from '@/components/ui'

/**
 * Prominent company chip: logo tile + emphasised name + tagline. Uses a real
 * logo from `public/` when present, otherwise a monogram fallback. Renders as a
 * link when `company.url` is set.
 */
export function CompanyBadge({ company }: { company: Company }) {
  const inner = (
    <>
      <span className="cb-logo">
        <FramedImage
          src={company.logo ? `${import.meta.env.BASE_URL}${company.logo}` : undefined}
          alt={company.name}
          fit="contain"
          pad={5}
          fallback={<span className="cb-mono">{company.name.charAt(0)}</span>}
        />
      </span>
      <span className="cb-text">
        <span className="cb-name">{company.name}</span>
        <span className="cb-sub">{company.tagline}</span>
      </span>
    </>
  )

  if (company.url) {
    return (
      <a
        className="company-badge"
        href={company.url}
        target="_blank"
        rel="noopener"
        title={`${company.name} — opens in a new tab`}
      >
        {inner}
      </a>
    )
  }
  return <div className="company-badge">{inner}</div>
}
