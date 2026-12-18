import { about, education } from '../data/content'
import { renderRich } from '../lib/renderRich'
import { SectionHeader } from './SectionHeader'
import { EducationIcon } from './icons/ui'

export function About() {
  return (
    <section className="block" id="about">
      <div className="wrap">
        <SectionHeader kick="03" title="About" />
        <div className="about-grid">
          <div className="about-body">
            {about.map((para, i) => (
              <p key={i} className={i === 0 ? undefined : 'sub'}>
                {renderRich(para)}
              </p>
            ))}
          </div>
          <aside className="edu-card">
            <div className="k">
              <EducationIcon /> Education
            </div>
            <div className="school">{education.school}</div>
            <div className="deg">{education.degree}</div>
            <div className="yr">{education.years}</div>
            <div className="gpa">
              <span>GPA</span>
              <b>{education.gpa}</b>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
