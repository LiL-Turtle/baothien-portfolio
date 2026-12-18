/** Technologies that have a brand glyph in `components/icons/BrandIcon`. */
export type TechKey = 'react' | 'ts' | 'next' | 'spring' | 'java'

export type MetricIcon = 'commit' | 'bolt' | 'grid' | 'box'
export type SkillIcon = 'backend' | 'frontend' | 'database' | 'tools'
export type CoverVariant = 'caris' | 'vis' | 'hrm'
export type ContactKind = 'email' | 'phone' | 'github' | 'location'

export interface Metric {
  icon: MetricIcon
  value: string
  suffix?: string
  label: string
}

export interface ProjectFeature {
  kicker: string
  title: string
  /** May contain **bold** markers. */
  body: string
}

export interface Project {
  id: string
  name: string
  role: string
  period: string
  mode: string
  cover: CoverVariant
  coverBadge: string
  coverTech: TechKey[]
  /** May contain **bold** markers. */
  description: string
  feature?: ProjectFeature
  /** Each item may contain **bold** markers. */
  highlights: string[]
  tags: string[]
}

export interface SkillItem {
  label: string
  tech?: TechKey
}

export interface SkillGroup {
  title: string
  icon: SkillIcon
  items: SkillItem[]
}

export interface LanguageItem {
  name: string
  detail: string
}

export interface Education {
  school: string
  degree: string
  years: string
  gpa: string
}

export interface ContactLink {
  kind: ContactKind
  label: string
  value: string
  href?: string
  /** When present, the row shows a Copy button for this exact string. */
  copy?: string
}

export interface Profile {
  name: string
  shortName: string
  initials: string
  /** File in public/ for the portrait photo; falls back to initials if absent. */
  avatar?: string
  /** File in public/ for the downloadable CV (PDF). Omit to hide the download button. */
  cvFile?: string
  role: string
  location: string
  status: string
  github: string
  githubLabel: string
  coreStack: TechKey[]
  headline: { pre: string; emph: string; post: string }
  /** May contain **bold** markers. */
  lead: string
}

export interface Company {
  id: string
  name: string
  tagline: string
  /** Overall tenure at the company, e.g. "Dec 2025 — Present". */
  period: string
  /** Logo file placed in `public/` — falls back to a monogram tile if missing. */
  logo: string
  /** Optional link to the company site; when set the badge becomes a link. */
  url?: string
}

/** A company together with the projects delivered there (work grouped by employer). */
export interface CompanyGroup extends Company {
  projects: Project[]
}
