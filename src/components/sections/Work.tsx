import type { CompanyGroup } from '@/types'
import { SectionHeader, Reveal } from '@/components/ui'
import { ProjectCard, CompanyBadge } from '@/components/work'
import { useContent } from '@/i18n'

function GroupHeader({ company }: { company: CompanyGroup }) {
  return (
    <div className="work-group-head">
      <CompanyBadge company={company} />
      <span className="work-group-period">{company.period}</span>
    </div>
  )
}

export function Work() {
  const { companies, ui } = useContent()
  return (
    <section className="block" id="work">
      <div className="wrap">
        <Reveal>
          <SectionHeader kick="01" title={ui.sections.work} />
        </Reveal>
        <div className="work-groups">
          {companies.map((company) => (
            <div className="work-group" key={company.id}>
              <Reveal>
                <GroupHeader company={company} />
              </Reveal>
              <div className="projects">
                {company.projects.map((project, i) => (
                  <Reveal key={project.id} delay={i * 80}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
