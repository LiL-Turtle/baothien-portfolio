import { profile } from '../data/content'
import { renderRich } from '../lib/renderRich'
import { ProfileCard } from './ProfileCard'
import { ArrowRightIcon, DownloadIcon, GithubIcon } from './icons/ui'

export function Hero() {
  const { pre, emph, post } = profile.headline
  return (
    <header className="hero">
      <div className="wrap">
        <div className="hero-text">
          <p className="eyebrow">{profile.role}</p>
          <h1 className="hero-title">
            {pre}
            <span className="soft">{emph}</span>
            {post}
          </h1>
          <p className="hero-lead">{renderRich(profile.lead)}</p>
          <span className="status">
            <span className="pulse" /> {profile.status}
          </span>
          <div className="cta-row">
            <a className="btn btn-primary" href="#work">
              View selected work
              <ArrowRightIcon />
            </a>
            {profile.cvFile && (
              <a
                className="btn btn-ghost"
                href={`${import.meta.env.BASE_URL}${profile.cvFile}`}
                download
              >
                <DownloadIcon />
                Download CV
              </a>
            )}
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener">
              <GithubIcon />
              GitHub
            </a>
          </div>
        </div>
        <ProfileCard />
      </div>
    </header>
  )
}
