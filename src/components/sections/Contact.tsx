import { EMAIL } from '@/data/content'
import type { ContactKind, ContactLink } from '@/types'
import { SectionHeader, Reveal, CopyButton } from '@/components/ui'
import { ExternalLinkIcon, GithubIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/icons'
import { useContent } from '@/i18n'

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
  const { contactLinks, profile, ui } = useContent()
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <Reveal>
          <SectionHeader kick="04" title={ui.sections.contact} />
        </Reveal>

        <Reveal className="contact-card">
          <div className="contact-intro">
            <h3 className="contact-lead">{ui.contact.lead}</h3>
            <p className="contact-sub">{ui.contact.sub}</p>
            <div className="contact-avail">
              <span className="pulse" /> {ui.contact.avail}
            </div>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                <MailIcon />
                {ui.contact.emailMe}
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener">
                <GithubIcon />
                {ui.contact.github}
              </a>
            </div>
          </div>

          <div className="contact-list">
            {contactLinks.map((c) => (
              <Row key={c.kind} link={c} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
