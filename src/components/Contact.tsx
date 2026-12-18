import { contactLinks, profile } from '../data/content'
import type { ContactKind, ContactLink } from '../types'
import { SectionHeader } from './SectionHeader'
import { CopyButton } from './CopyButton'
import { ExternalLinkIcon, GithubIcon, MailIcon, PhoneIcon, PinIcon } from './icons/ui'

const email = contactLinks.find((c) => c.kind === 'email')?.value ?? ''

function ContactIcon({ kind }: { kind: ContactKind }) {
  switch (kind) {
    case 'email':
      return <MailIcon />
    case 'phone':
      return <PhoneIcon />
    case 'github':
      return <GithubIcon />
    case 'location':
      return <PinIcon />
    default:
      return null
  }
}

function Row({ link }: { link: ContactLink }) {
  const body = (
    <>
      <span className="ci">
        <ContactIcon kind={link.kind} />
      </span>
      <span className="ct">
        <span className="lab">{link.label}</span>
        <span className="val">{link.value}</span>
      </span>
      {link.copy && <CopyButton text={link.copy} />}
      {link.href && <ExternalLinkIcon />}
    </>
  )

  return link.href ? (
    <a className="cline" href={link.href} target="_blank" rel="noopener">
      {body}
    </a>
  ) : (
    <div className="cline">{body}</div>
  )
}

export function Contact() {
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <SectionHeader kick="04" title="Get in touch" />

        <div className="contact-card">
          <div className="contact-intro">
            <h3 className="contact-lead">Let&rsquo;s build something great together.</h3>
            <p className="contact-sub">
              Looking for a full-stack engineer who can own features from database to UI? Tell me
              about the role or project and I&rsquo;ll get back to you.
            </p>
            <div className="contact-avail">
              <span className="pulse" /> Open to full-stack roles · Ho Chi Minh City (GMT+7)
            </div>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${email}`}>
                <MailIcon />
                Email me
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener">
                <GithubIcon />
                GitHub
              </a>
            </div>
          </div>

          <div className="contact-list">
            {contactLinks.map((c) => (
              <Row key={c.kind} link={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
