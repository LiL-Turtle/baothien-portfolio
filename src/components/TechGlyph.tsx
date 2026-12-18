import type { TechKey } from '../types'
import { BrandIcon, brandColor, techName } from './icons/BrandIcon'

/** A brand-logo tile that reveals the technology name in a tooltip on hover. */
export function TechGlyph({ name }: { name: TechKey }) {
  return (
    <span className="gi" style={{ color: brandColor[name] }} aria-label={techName[name]}>
      <BrandIcon name={name} />
      <span className="gi-tip" role="tooltip">
        {techName[name]}
      </span>
    </span>
  )
}
