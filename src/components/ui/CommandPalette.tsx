import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { EMAIL } from '@/data/content'
import { ArrowRightIcon, DownloadIcon, GithubIcon, MailIcon } from '@/components/icons'
import { useContent } from '@/i18n'

interface Cmd {
  id: string
  label: string
  group: string
  icon: ReactNode
  hint?: string
  keywords?: string
  run: () => void
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function ThemeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * ⌘K / Ctrl+K command palette: fuzzy-free filter over section jumps and quick
 * actions (download CV, GitHub, email, toggle theme). Opens on the shortcut or
 * an `open-cmdk` window event (dispatched by the nav trigger). Keyboard-driven:
 * ↑/↓ to move, ↵ to run, esc to close.
 */
export function CommandPalette() {
  const { profile, ui } = useContent()
  const c = ui.cmdk
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const commands = useMemo<Cmd[]>(() => {
    const base = import.meta.env.BASE_URL
    const jump = (id: string) => () => {
      setOpen(false)
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    const nav = <ArrowRightIcon />
    const list: Cmd[] = [
      { id: 'work', label: c.work, group: c.navigate, icon: nav, keywords: 'projects caris experience', run: jump('work') },
      { id: 'skills', label: c.skills, group: c.navigate, icon: nav, keywords: 'tech stack tools', run: jump('skills') },
      { id: 'about', label: c.about, group: c.navigate, icon: nav, keywords: 'bio education', run: jump('about') },
      { id: 'contact', label: c.contact, group: c.navigate, icon: nav, keywords: 'email reach hire', run: jump('contact') },
      { id: 'top', label: c.top, group: c.navigate, icon: nav, run: jump('top') },
    ]
    if (profile.cvFile) {
      list.push({
        id: 'cv',
        label: c.downloadCV,
        group: c.actions,
        icon: <DownloadIcon />,
        hint: 'PDF',
        keywords: 'resume',
        run: () => {
          setOpen(false)
          const a = document.createElement('a')
          a.href = `${base}${profile.cvFile}`
          a.download = ''
          document.body.appendChild(a)
          a.click()
          a.remove()
        },
      })
    }
    list.push(
      {
        id: 'github',
        label: c.openGithub,
        group: c.actions,
        icon: <GithubIcon />,
        keywords: 'repo code source',
        run: () => {
          setOpen(false)
          window.open(profile.github, '_blank', 'noopener')
        },
      },
      {
        id: 'email',
        label: c.emailMe,
        group: c.actions,
        icon: <MailIcon />,
        hint: EMAIL,
        keywords: 'contact mail',
        run: () => {
          setOpen(false)
          window.location.href = `mailto:${EMAIL}`
        },
      },
      {
        id: 'theme',
        label: c.toggleTheme,
        group: c.actions,
        icon: <ThemeIcon />,
        keywords: 'dark light mode',
        run: () => {
          setOpen(false)
          document.querySelector<HTMLButtonElement>('.theme-btn')?.click()
        },
      },
    )
    return list
  }, [c, profile])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return commands
    return commands.filter((c) =>
      `${c.label} ${c.keywords ?? ''} ${c.group}`.toLowerCase().includes(term),
    )
  }, [q, commands])

  // Open on ⌘K / Ctrl+K or an external event; close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-cmdk', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-cmdk', onOpen)
    }
  }, [])

  // Focus the input and lock background scroll while open.
  useEffect(() => {
    if (!open) return
    setQ('')
    setActive(0)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => {
      document.body.style.overflow = prevOverflow
      window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => setActive(0), [q])

  // Keep the highlighted row scrolled into view.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[active]?.run()
    }
  }

  return (
    <div
      className="cmdk-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false)
      }}
    >
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Command menu">
        <div className="cmdk-input">
          <SearchIcon />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onInputKey}
            placeholder={c.placeholder}
            aria-label="Search commands"
          />
          <kbd>esc</kbd>
        </div>
        <div className="cmdk-list" ref={listRef}>
          {filtered.length === 0 && <div className="cmdk-empty">{c.empty}</div>}
          {filtered.map((cmd, i) => {
            const showGroup = i === 0 || filtered[i - 1].group !== cmd.group
            return (
              <Fragment key={cmd.id}>
                {showGroup && <div className="cmdk-group">{cmd.group}</div>}
                <button
                  type="button"
                  data-idx={i}
                  className={`cmdk-item${i === active ? ' active' : ''}`}
                  onMouseMove={() => setActive(i)}
                  onClick={() => cmd.run()}
                >
                  <span className="cmdk-ic">{cmd.icon}</span>
                  <span className="cmdk-label">{cmd.label}</span>
                  {cmd.hint && <span className="cmdk-hint">{cmd.hint}</span>}
                </button>
              </Fragment>
            )
          })}
        </div>
        <div className="cmdk-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {c.navHint}
          </span>
          <span>
            <kbd>↵</kbd> {c.selectHint}
          </span>
          <span>
            <kbd>esc</kbd> {c.closeHint}
          </span>
        </div>
      </div>
    </div>
  )
}
