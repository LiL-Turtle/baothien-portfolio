import type { IconType } from 'react-icons'
import {
  SiSpringboot,
  SiSpringsecurity,
  SiSpring,
  SiHibernate,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiAntdesign,
  SiReactquery,
  SiVite,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiApachemaven,
  SiPostman,
  SiGithub,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import { DiMsqlServer } from 'react-icons/di'
import {
  TbDatabase,
  TbDatabaseSearch,
  TbApi,
  TbStack2,
  TbRefresh,
  TbSparkles,
  TbBox,
  TbMasksTheater,
} from 'react-icons/tb'

export interface SkillMeta {
  Icon: IconType
  /** Any CSS color — a theme token for brand hues that need it, else a brand hex. */
  color: string
}

/**
 * Logo (or a fitting glyph) per skill, keyed by its label in `content.ts`.
 * Real brand marks come from react-icons; concepts without a logo use a
 * meaningful generic icon in a muted tone so the brand logos stay the accent.
 */
export const skillIcons: Record<string, SkillMeta> = {
  // Backend
  Java: { Icon: FaJava, color: 'var(--java)' },
  'Spring Boot': { Icon: SiSpringboot, color: 'var(--spring)' },
  'Spring Security (JWT)': { Icon: SiSpringsecurity, color: 'var(--spring)' },
  'Spring Data JPA': { Icon: SiSpring, color: 'var(--spring)' },
  MyBatis: { Icon: TbDatabase, color: 'var(--muted)' },
  QueryDSL: { Icon: TbDatabaseSearch, color: 'var(--muted)' },
  Hibernate: { Icon: SiHibernate, color: 'var(--fg)' },
  'REST APIs': { Icon: TbApi, color: 'var(--muted)' },
  'Spring Modulith': { Icon: SiSpring, color: 'var(--spring)' },

  // Frontend
  React: { Icon: SiReact, color: 'var(--react)' },
  'Next.js': { Icon: SiNextdotjs, color: 'var(--next)' },
  TypeScript: { Icon: SiTypescript, color: 'var(--ts)' },
  'Ant Design': { Icon: SiAntdesign, color: '#1677ff' },
  'TanStack Query': { Icon: SiReactquery, color: '#ef4444' },
  Zustand: { Icon: TbBox, color: 'var(--muted)' },
  Vite: { Icon: SiVite, color: '#7c7bff' },
  Tailwind: { Icon: SiTailwindcss, color: '#06b6d4' },

  // Database
  'SQL Server': { Icon: DiMsqlServer, color: '#e0564f' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4f86d6' },
  MySQL: { Icon: SiMysql, color: '#5a8bb0' },

  // Tools & Practices
  'Git / GitHub': { Icon: SiGithub, color: 'var(--fg)' },
  Docker: { Icon: SiDocker, color: '#2496ed' },
  'Maven / Gradle': { Icon: SiApachemaven, color: 'var(--muted)' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  Playwright: { Icon: TbMasksTheater, color: '#2ead33' },
  Agile: { Icon: TbRefresh, color: 'var(--muted)' },
  'Multi-tenant Architecture': { Icon: TbStack2, color: 'var(--muted)' },
  'AI-assisted Development': { Icon: TbSparkles, color: 'var(--accent)' },
}
