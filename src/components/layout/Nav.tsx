import { useEffect, useMemo, useState } from 'react'
import { ThemeToggle, LangSwitcher } from '@/components/ui'
import { SearchIcon } from '@/components/icons'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useContent } from '@/i18n'

export function Nav() {
  const { ui } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const ids = useMemo(() => ['work', 'skills', 'about', 'contact'], [])
  const active = useScrollSpy(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="wrap">
        <a className="brand" href="#top">
          <span className="dot" />
          Bao Thien
        </a>
        <div className="nav-links">
          <a href="#work" className={active === 'work' ? 'active' : undefined}>
            {ui.nav.work}
          </a>
          <a href="#skills" className={active === 'skills' ? 'active' : undefined}>
            {ui.nav.skills}
          </a>
          <a href="#about" className={active === 'about' ? 'active' : undefined}>
            {ui.nav.about}
          </a>
          <a href="#contact" className={`nav-cta${active === 'contact' ? ' active' : ''}`}>
            {ui.nav.contact}
          </a>
          <span className="nav-divider" aria-hidden="true" />
          <button
            type="button"
            className="cmdk-trigger"
            onClick={() => window.dispatchEvent(new Event('open-cmdk'))}
            aria-label="Open command menu"
            title="Command menu (⌘K / Ctrl+K)"
          >
            <SearchIcon />
            <span>{ui.nav.search}</span>
            <kbd>⌘K</kbd>
          </button>
          <LangSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
