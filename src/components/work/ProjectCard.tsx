import type { Project } from '@/types'
import { renderRich } from '@/lib/renderRich'
import { ProjectCover } from './ProjectCover'
import { handleSpotlight } from '@/lib/spotlight'

function FeatureBranchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 18-6-6 6-6M16 6l6 6-6 6M14 4l-4 16" />
    </svg>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project" onMouseMove={handleSpotlight}>
      <div className="p-side">
        <ProjectCover variant={project.cover} badge={project.coverBadge} tech={project.coverTech} />
        <div className="p-when">{project.period}</div>
        <div className="p-mode">{project.mode}</div>
      </div>

      <div className="p-body">
        <h3 className="p-name">{project.name}</h3>
        <p className="p-role">{project.role}</p>
        <p className="p-desc">{renderRich(project.description)}</p>

        {project.feature && (
          <div className="feature">
            <div className="ic">
              <FeatureBranchIcon />
            </div>
            <div>
              <div className="k">{project.feature.kicker}</div>
              <h4>{project.feature.title}</h4>
              <p>{renderRich(project.feature.body)}</p>
            </div>
          </div>
        )}

        <ul className="p-high">
          {project.highlights.map((h, i) => (
            <li key={i}>{renderRich(h)}</li>
          ))}
        </ul>

        <div className="tags">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
