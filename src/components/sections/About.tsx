import { renderRich } from '@/lib/renderRich'
import { SectionHeader, Reveal } from '@/components/ui'
import { EducationIcon } from '@/components/icons'
import { useContent } from '@/i18n'

export function About() {
  const { about, education, ui } = useContent()
  return (
    <section className="block" id="about">
      <div className="wrap">
        <Reveal>
          <SectionHeader kick="03" title={ui.sections.about} />
        </Reveal>
        <Reveal className="about-grid">
          <div className="about-body">
            {about.map((para, i) => (
              <p key={i} className={i === 0 ? undefined : 'sub'}>
                {renderRich(para)}
              </p>
            ))}
          </div>
          <aside className="edu-card">
            <div className="k">
              <EducationIcon /> {ui.about.education}
            </div>
            <div className="school">{education.school}</div>
            <div className="deg">{education.degree}</div>
            <div className="yr">{education.years}</div>
            <div className="gpa">
              <span>GPA</span>
              <b>{education.gpa}</b>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
