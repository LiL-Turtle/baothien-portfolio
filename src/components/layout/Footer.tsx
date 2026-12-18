import { useContent } from '@/i18n'

export function Footer() {
  const { profile, ui } = useContent()
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="to-top">
          {ui.footer.toTop}
        </a>
      </div>
    </footer>
  )
}
