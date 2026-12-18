import { skillIcons } from '@/components/icons'

// Curated stack (real brand marks) for the moving belt, in a pleasing order.
const BELT = [
  'Java',
  'Spring Boot',
  'Spring Security (JWT)',
  'Hibernate',
  'React',
  'Next.js',
  'TypeScript',
  'Ant Design',
  'TanStack Query',
  'Vite',
  'Tailwind',
  'PostgreSQL',
  'MySQL',
  'SQL Server',
  'Docker',
  'Maven / Gradle',
  'Postman',
  'Playwright',
  'Git / GitHub',
]

function Item({ label }: { label: string }) {
  const meta = skillIcons[label]
  if (!meta) return null
  const { Icon, color } = meta
  return (
    <span className="mq-item">
      <Icon style={{ color }} aria-hidden />
      {label}
    </span>
  )
}

/**
 * Full-bleed belt of tech logos that scrolls continuously (pauses on hover).
 * The list is rendered twice so the -50% translate loops seamlessly. The whole
 * animation is disabled under prefers-reduced-motion in CSS.
 */
export function TechMarquee() {
  return (
    <section className="marquee-band" aria-label="Tech stack">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {BELT.map((l) => (
            <Item key={`a-${l}`} label={l} />
          ))}
          {BELT.map((l) => (
            <Item key={`b-${l}`} label={l} />
          ))}
        </div>
      </div>
    </section>
  )
}
