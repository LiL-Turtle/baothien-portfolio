import type { CSSProperties } from 'react'
import type { SkillIcon } from '@/types'
import { SectionHeader, Reveal } from '@/components/ui'
import { skillIcons } from '@/components/icons'
import { useInView } from '@/hooks/useInView'
import { handleSpotlight } from '@/lib/spotlight'
import { useContent } from '@/i18n'

function GroupIcon({ name }: { name: SkillIcon }) {
  switch (name) {
    case 'backend':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 2 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 20 16z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
        </svg>
      )
    case 'frontend':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      )
    case 'database':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
        </svg>
      )
    case 'tools':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.3-2.3 2.5-2.5z" />
        </svg>
      )
    default:
      return null
  }
}

export function Skills() {
  const { skillGroups, languages, howIWork, ui } = useContent()
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 })
  let chipIndex = 0
  return (
    <section className="block" id="skills">
      <div className="wrap">
        <Reveal>
          <SectionHeader kick="02" title={ui.sections.skills} note={ui.sections.skillsNote} />
        </Reveal>

        <div className={`skills-grid${inView ? ' in' : ''}`} ref={ref}>
          {skillGroups.map((group) => (
            <div className="skillcard" key={group.title} onMouseMove={handleSpotlight}>
              <h4>
                <GroupIcon name={group.icon} /> {group.title}
              </h4>
              <div className="chiprow">
                {group.items.map((item) => {
                  const meta = skillIcons[item.label]
                  const Icon = meta?.Icon
                  const i = chipIndex++
                  return (
                    <span className="chip" key={item.label} style={{ '--i': i } as CSSProperties}>
                      {Icon && <Icon style={{ color: meta.color }} aria-hidden />}
                      {item.label}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="extras">
          <div className="extra">
            <h4>{ui.skills.languages}</h4>
            {languages.map((l) => (
              <div className="line" key={l.name}>
                <span>{l.name}</span>
                <span className="v">{l.detail}</span>
              </div>
            ))}
          </div>
          <div className="extra">
            <h4>{ui.skills.howIWork}</h4>
            <ul>
              {howIWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
