/** Translatable UI strings (everything not coming from the content data). */
export interface Ui {
  nav: { work: string; skills: string; about: string; contact: string; search: string }
  hero: { viewWork: string; downloadCV: string; github: string; badge: string; coreStack: string }
  sections: { work: string; skills: string; skillsNote: string; about: string; contact: string }
  skills: { languages: string; howIWork: string }
  about: { education: string }
  contact: {
    lead: string
    sub: string
    avail: string
    emailMe: string
    github: string
    copy: string
    copied: string
  }
  footer: { toTop: string }
  metricsAria: string
  cmdk: {
    placeholder: string
    navigate: string
    actions: string
    work: string
    skills: string
    about: string
    contact: string
    top: string
    downloadCV: string
    openGithub: string
    emailMe: string
    toggleTheme: string
    navHint: string
    selectHint: string
    closeHint: string
    empty: string
  }
  lang: string
}

interface ProjectCopy {
  role: string
  period: string
  mode: string
  coverBadge: string
  description: string
  highlights: string[]
}

/** The per-language text. Structure (tech keys, tags, icons, ids) lives in content.ts. */
export interface Copy {
  profile: {
    role: string
    location: string
    status: string
    headline: { pre: string; emph: string; post: string }
    lead: string
  }
  metricLabels: string[]
  company: { tagline: string; period: string }
  projects: {
    caris: ProjectCopy & { feature: { kicker: string; title: string; body: string } }
    visibility: ProjectCopy
    hrmx: ProjectCopy
  }
  skillTitles: string[]
  languages: { name: string; detail: string }[]
  howIWork: string[]
  about: string[]
  education: { degree: string; years: string }
  contact: {
    labels: { email: string; phone: string; github: string; location: string }
    locationValue: string
  }
  ui: Ui
}
