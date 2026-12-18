import type {
  Profile,
  Metric,
  Project,
  SkillGroup,
  LanguageItem,
  Education,
  ContactLink,
  CompanyGroup,
} from '../types'

/**
 * All portfolio content lives here, typed and separate from presentation.
 * Edit this file to update the site — components just render these values.
 * `**double asterisks**` mark emphasis (rendered as <strong>).
 */

export const profile: Profile = {
  name: 'Nguyen Ngoc Bao Thien',
  shortName: 'Nguyen Ngoc Bao Thien',
  initials: 'BT',
  avatar: 'avatar.png',
  cvFile: 'Nguyen-Ngoc-Bao-Thien-CV.pdf',
  role: 'Full-stack Software Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  status: 'Open to full-stack engineering roles',
  github: 'https://github.com/LiL-Turtle',
  githubLabel: 'github.com/LiL-Turtle',
  coreStack: ['java', 'spring', 'react', 'ts', 'next'],
  headline: {
    pre: 'I build products ',
    emph: 'end‑to‑end', // non-breaking hyphens
    post: ', from UI to API.',
  },
  lead:
    "Hi, I'm **Nguyen Ngoc Bao Thien** — a full-stack engineer at Cyberlogitec shipping " +
    'accounting and supply-chain software on **Java / Spring Boot** and ' +
    '**React / TypeScript**. I like owning a feature from the database to the last pixel.',
}

export const metrics: Metric[] = [
  { icon: 'commit', value: '300', suffix: '+', label: 'Production changes shipped' },
  { icon: 'bolt', value: '90', suffix: '%', label: 'Faster report-defect fixes via my AI tool' },
  { icon: 'grid', value: '40', suffix: '+', label: 'Screens standardized on shared components' },
  { icon: 'box', value: '3', label: 'Products across ERP, HR & logistics' },
]

/**
 * Projects are grouped by the company they were delivered at. To add another
 * employer, declare its projects here and append a new entry to `companies`.
 */
const cyberlogitecProjects: Project[] = [
  {
    id: 'caris',
    name: 'CARIS',
    role: 'Software Engineer, Full-stack',
    period: 'May 2026 — Present',
    mode: 'On-site · Ho Chi Minh City',
    cover: 'caris',
    coverBadge: 'Accounting ERP',
    coverTech: ['next', 'react', 'spring'],
    description:
      'Freight-forwarding & logistics ERP, migrated from a legacy stack to modern web by a ' +
      '30+ engineer team. I own the **Accounting module** end-to-end on Next.js 15 / React 19 ' +
      'and Spring Boot 3 / Java 21, over a multi-tenant, per-tenant-database SQL Server backend.',
    feature: {
      kicker: 'Flagship — a tool I built',
      title: 'AI-powered decoder for an obfuscated report format',
      body:
        "The team couldn't inspect a proprietary report-template format. My tool — now used " +
        'across the **entire dev team** — decodes it and **cut report-SQL defect fixes by over 90%**, ' +
        'with automated diff and checksum proof of every change.',
    },
    highlights: [
      'Delivered **300+ production changes**, owning A/P & A/R invoicing, Balance Sheet, Trial ' +
        'Balance, Aging, Deposit & Payment, Bank Batch and Debit/Credit — with multi-currency and ' +
        'drill-down reporting.',
      'Standardized **40+ screens** onto shared form, grid and button-level authorization ' +
        'components across Accounting, Sales and Air/Ocean Import–Export.',
      'Raised release confidence by reviewing, debugging and hardening **AI-assisted Playwright ' +
        'E2E** specs against the live app with QA.',
    ],
    tags: [
      'Next.js 15', 'React 19', 'TypeScript', 'Spring Boot 3', 'Java 21',
      'MyBatis', 'SQL Server', 'Multi-tenant', 'Playwright',
    ],
  },
  {
    id: 'visibility',
    name: 'CARIS Visibility',
    role: 'Full-stack · Legacy migration',
    period: '2026',
    mode: 'Project · Legacy OPUS migration',
    cover: 'vis',
    coverBadge: 'Supply-chain visibility',
    coverTech: ['react', 'ts', 'spring'],
    description:
      'Warehouse and supply-chain visibility platform. I migrated legacy OPUS (Struts/iBatis) ' +
      'screens to a modern stack end-to-end — Inventory by Location/Lot, Inbound/Outbound, Aging, ' +
      'PO/container tracking and shipment-forecast dashboards.',
    highlights: [
      'Shipped the front end on React 19 / Ant Design / TanStack Query (Vite) and the back end on ' +
        'Spring Boot 3 / Java 21 / MyBatis.',
      '**Used — and extended —** the team’s AI-assisted porting tooling to scaffold DTOs, mappers ' +
        'and REST endpoints from legacy SQL / VOs, **delivering a month ahead of plan**.',
      'Enforced multi-tenant isolation and button-level security (per-tenant DB routing via ' +
        'X-Tenant-Id, Spring Modulith, RBAC), catching parity defects pre-release via AI-assisted ' +
        'comparison against legacy OPUS.',
    ],
    tags: [
      'React 19', 'Ant Design', 'TanStack Query', 'Zustand', 'Vite',
      'Spring Boot 3', 'Spring Modulith', 'RBAC', 'SQL Server',
    ],
  },
  {
    id: 'hrm-x',
    name: 'HRM-x',
    role: 'Software Engineer, Full-stack',
    period: 'Dec 2025 — Apr 2026',
    mode: 'Hybrid',
    cover: 'hrm',
    coverBadge: 'HR platform',
    coverTech: ['spring', 'java', 'react'],
    description:
      'Production HR platform spanning employee, attendance, leave and payroll operations. ' +
      'I built full-stack features (UI → API) on a reusable component architecture.',
    highlights: [
      'Designed secure RESTful APIs with Spring Boot 3 / Java 17 — **JWT authentication and ' +
        'role-based access** over PostgreSQL and MyBatis.',
      'Optimized payroll and attendance/period calculations and complex high-volume queries for ' +
        'faster, more reliable processing.',
      'Delivered responsive React / TypeScript / Ant Design / Zustand UIs, troubleshooting ' +
        'production issues across the SDLC.',
    ],
    tags: [
      'Spring Boot 3', 'Java 17', 'PostgreSQL', 'MyBatis', 'JWT',
      'React 18', 'Ant Design 5', 'Zustand', 'Tailwind',
    ],
  },
]

/** Work experience grouped by employer. Add more entries for more companies. */
export const companies: CompanyGroup[] = [
  {
    id: 'cyberlogitec',
    name: 'Cyberlogitec',
    tagline: 'Logistics & supply-chain software',
    period: 'Dec 2025 — Present',
    logo: 'cyberlogitec.jpg',
    url: 'https://www.cyberlogitec.com',
    projects: cyberlogitecProjects,
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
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
    title: 'Frontend',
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
    title: 'Database',
    icon: 'database',
    items: [{ label: 'SQL Server' }, { label: 'PostgreSQL' }, { label: 'MySQL' }],
  },
  {
    title: 'Tools & Practices',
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

export const languages: LanguageItem[] = [
  { name: 'English', detail: 'Intermediate · TOEIC R&L 835/990' },
  { name: 'Vietnamese', detail: 'Native' },
]

export const howIWork: string[] = [
  'Analytical, problem-first thinker',
  'Team player & clear communicator',
  'Proactive, self-driven learner',
]

export const about: string[] = [
  'I’m a full-stack software engineer based in Ho Chi Minh City. Day to day I ship accounting ' +
    'and supply-chain features at Cyberlogitec — equally at home writing Spring Boot services and ' +
    'MyBatis mappers as I am building React / TypeScript interfaces.',
  'What I enjoy most is owning the whole slice of a feature: modelling the data, designing the API, ' +
    'and getting the UI right. I’m drawn to the hard, unglamorous parts — legacy migrations, ' +
    'multi-currency accounting logic, multi-tenant security — and to building tooling that makes the ' +
    'whole team faster, like the report-format decoder now used across our dev team.',
  'I aim to grow into a **senior full-stack engineer** who raises a team’s delivery speed and ' +
    'code quality.',
]

export const education: Education = {
  school: 'Academy of Cryptography Techniques',
  degree: 'Bachelor of Information Technology',
  years: '2022 — 2026 · Ho Chi Minh City',
  gpa: '3.1 / 4.0',
}

export const contactLinks: ContactLink[] = [
  { kind: 'email', label: 'Email', value: 'baothien9900@gmail.com', copy: 'baothien9900@gmail.com' },
  { kind: 'phone', label: 'Phone', value: '+84 382 143 560', copy: '+84382143560' },
  {
    kind: 'github',
    label: 'GitHub',
    value: 'github.com/LiL-Turtle',
    href: 'https://github.com/LiL-Turtle',
  },
  { kind: 'location', label: 'Location', value: 'Ho Chi Minh City, Vietnam' },
]
