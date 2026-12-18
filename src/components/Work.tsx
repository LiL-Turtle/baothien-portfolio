import { companies } from '../data/content'
import type { CompanyGroup } from '../types'
import { SectionHeader } from './SectionHeader'
import { ProjectCard } from './ProjectCard'
import { CompanyBadge } from './CompanyBadge'

function GroupHeader({ company }: { company: CompanyGroup }) {
  return (
    <div className="work-group-head">
      <CompanyBadge company={company} />
      <span className="work-group-period">{company.period}</span>
    </div>
  )
}

export function Work() {
  return (
    <section className="block" id="work">
      <div className="wrap">
        <SectionHeader kick="01" title="Selected work" />
        <div className="work-groups">
          {companies.map((company) => (
            <div className="work-group" key={company.id}>
              <GroupHeader company={company} />
              <div className="projects">
                {company.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
