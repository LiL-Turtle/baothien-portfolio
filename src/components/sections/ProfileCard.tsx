import { TechGlyph, FramedImage } from '@/components/ui'
import { PinIcon, StarIcon } from '@/components/icons'
import { useContent } from '@/i18n'

export function ProfileCard() {
  const { profile, ui } = useContent()
  return (
    <div className="hero-visual">
      <div className="hv-dots" />
      <div className="hv-glow" />
      <div className="hv-card">
        <div className="hv-badge">
          <StarIcon /> {ui.hero.badge}
        </div>
        <div className="hv-avatar">
          <FramedImage
            src={profile.avatar ? `${import.meta.env.BASE_URL}${profile.avatar}` : undefined}
            alt={profile.shortName}
            fit="cover"
            fallback={<span className="ini">{profile.initials}</span>}
          />
        </div>
        <div className="hv-name">{profile.shortName}</div>
        <div className="hv-role">{profile.role}</div>
        <div className="hv-loc">
          <PinIcon /> {profile.location}
        </div>
        <div className="hv-rule" />
        <div className="hv-stacklbl">{ui.hero.coreStack}</div>
        <div className="hv-stack">
          {profile.coreStack.map((t) => (
            <TechGlyph key={t} name={t} />
          ))}
        </div>
      </div>
    </div>
  )
}
