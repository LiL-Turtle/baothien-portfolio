import type {
  CompanyGroup,
  ContactLink,
  CoverVariant,
  Education,
  LanguageItem,
  Metric,
  Profile,
  Project,
  SkillGroup,
  SkillItem,
  TechKey,
} from '../types'
import type { Lang } from '@/i18n/lang'
import type { Copy, Ui } from './copy/types'
import en from './copy/en.json'
import vi from './copy/vi.json'
import ko from './copy/ko.json'
import ja from './copy/ja.json'

/**
 * Content split from copy: the language-independent structure (tech keys, tags,
 * icons, ids, contact values) lives here once; the translatable text lives in
 * `copy/<lang>.ts`. `build()` merges the two per language into `CONTENT`, which
 * `useContent()` resolves to the active language.
 */

// ---- language-independent constants ----
export const EMAIL = 'baothien9900@gmail.com'
const PHONE = '+84 382 143 560'
const PHONE_RAW = '+84382143560'
export const GITHUB_URL = 'https://github.com/LiL-Turtle'
const GITHUB_LABEL = 'github.com/LiL-Turtle'

const CORE_STACK: TechKey[] = ['java', 'spring', 'react', 'ts', 'next']

const METRIC_META: Pick<Metric, 'icon' | 'value' | 'suffix'>[] = [
  { icon: 'commit', value: '300', suffix: '+' },
  { icon: 'bolt', value: '90', suffix: '%' },
  { icon: 'grid', value: '40', suffix: '+' },
  { icon: 'box', value: '3' },
]

interface ProjStruct {
  id: string
  name: string
  cover: CoverVariant
  coverTech: TechKey[]
  tags: string[]
}

const CARIS: ProjStruct = {
  id: 'caris',
  name: 'CARIS',
  cover: 'caris',
  coverTech: ['next', 'react', 'spring'],
  tags: ['Next.js 15', 'React 19', 'TypeScript', 'Spring Boot 3', 'Java 21', 'MyBatis', 'SQL Server', 'Multi-tenant', 'Playwright'],
}
const VIS: ProjStruct = {
  id: 'visibility',
  name: 'CARIS Visibility',
  cover: 'vis',
  coverTech: ['react', 'ts', 'spring'],
  tags: ['React 19', 'Ant Design', 'TanStack Query', 'Zustand', 'Vite', 'Spring Boot 3', 'Spring Modulith', 'RBAC', 'SQL Server'],
}
const HRM: ProjStruct = {
  id: 'hrm-x',
  name: 'HRM-x',
  cover: 'hrm',
  coverTech: ['spring', 'java', 'react'],
  tags: ['Spring Boot 3', 'Java 17', 'PostgreSQL', 'MyBatis', 'JWT', 'React 18', 'Ant Design 5', 'Zustand', 'Tailwind'],
}

const SKILL_STRUCT: { icon: SkillGroup['icon']; items: SkillItem[] }[] = [
  {
    icon: 'backend',
    items: [
      { label: 'Java', tech: 'java' },
      { label: 'Spring Boot', tech: 'spring' },
      { label: 'Spring Security (JWT)' },
      { label: 'Spring Data JPA' },
      { label: 'MyBatis' },
      { label: 'QueryDSL' },
      { label: 'Hibernate' },
      { label: 'REST APIs' },
      { label: 'Spring Modulith' },
    ],
  },
  {
    icon: 'frontend',
    items: [
      { label: 'React', tech: 'react' },
      { label: 'Next.js', tech: 'next' },
      { label: 'TypeScript', tech: 'ts' },
      { label: 'Ant Design' },
      { label: 'TanStack Query' },
      { label: 'Zustand' },
      { label: 'Vite' },
      { label: 'Tailwind' },
    ],
  },
  {
    icon: 'database',
    items: [{ label: 'SQL Server' }, { label: 'PostgreSQL' }, { label: 'MySQL' }],
  },
  {
    icon: 'tools',
    items: [
      { label: 'Git / GitHub' },
      { label: 'Docker' },
      { label: 'Maven / Gradle' },
      { label: 'Postman' },
      { label: 'Playwright' },
      { label: 'Agile' },
      { label: 'Multi-tenant Architecture' },
      { label: 'AI-assisted Development' },
    ],
  },
]

const EDU_SCHOOL = 'Academy of Cryptography Techniques'
const EDU_GPA = '3.1 / 4.0'

export interface AppContent {
  profile: Profile
  metrics: Metric[]
  companies: CompanyGroup[]
  skillGroups: SkillGroup[]
  languages: LanguageItem[]
  howIWork: string[]
  about: string[]
  education: Education
  contactLinks: ContactLink[]
  ui: Ui
}

function build(c: Copy): AppContent {
  const projects: Project[] = [
    {
      ...CARIS,
      role: c.projects.caris.role,
      period: c.projects.caris.period,
      mode: c.projects.caris.mode,
      coverBadge: c.projects.caris.coverBadge,
      description: c.projects.caris.description,
      feature: c.projects.caris.feature,
      highlights: c.projects.caris.highlights,
    },
    {
      ...VIS,
      role: c.projects.visibility.role,
      period: c.projects.visibility.period,
      mode: c.projects.visibility.mode,
      coverBadge: c.projects.visibility.coverBadge,
      description: c.projects.visibility.description,
      highlights: c.projects.visibility.highlights,
    },
    {
      ...HRM,
      role: c.projects.hrmx.role,
      period: c.projects.hrmx.period,
      mode: c.projects.hrmx.mode,
      coverBadge: c.projects.hrmx.coverBadge,
      description: c.projects.hrmx.description,
      highlights: c.projects.hrmx.highlights,
    },
  ]

  return {
    profile: {
      name: 'Nguyen Ngoc Bao Thien',
      shortName: 'Nguyen Ngoc Bao Thien',
      initials: 'BT',
      avatar: 'avatar.png',
      cvFile: 'Nguyen-Ngoc-Bao-Thien-CV.pdf',
      role: c.profile.role,
      location: c.profile.location,
      status: c.profile.status,
      github: GITHUB_URL,
      githubLabel: GITHUB_LABEL,
      coreStack: CORE_STACK,
      headline: c.profile.headline,
      lead: c.profile.lead,
    },
    metrics: METRIC_META.map((m, i) => ({ ...m, label: c.metricLabels[i] })),
    companies: [
      {
        id: 'cyberlogitec',
        name: 'Cyberlogitec',
        tagline: c.company.tagline,
        period: c.company.period,
        logo: 'cyberlogitec.jpg',
        url: 'https://www.cyberlogitec.com',
        projects,
      },
    ],
    skillGroups: SKILL_STRUCT.map((s, i) => ({ title: c.skillTitles[i], icon: s.icon, items: s.items })),
    languages: c.languages,
    howIWork: c.howIWork,
    about: c.about,
    education: { school: EDU_SCHOOL, degree: c.education.degree, years: c.education.years, gpa: EDU_GPA },
    contactLinks: [
      { kind: 'email', label: c.contact.labels.email, value: EMAIL, copy: EMAIL },
      { kind: 'phone', label: c.contact.labels.phone, value: PHONE, copy: PHONE_RAW },
      { kind: 'github', label: c.contact.labels.github, value: GITHUB_LABEL, href: GITHUB_URL },
      { kind: 'location', label: c.contact.labels.location, value: c.contact.locationValue },
    ],
    ui: c.ui,
  }
}

export const CONTENT: Record<Lang, AppContent> = {
  en: build(en),
  vi: build(vi),
  ko: build(ko),
  ja: build(ja),
}
