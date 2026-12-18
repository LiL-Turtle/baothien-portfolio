import { profile } from '../data/content'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="to-top">
          back to top ↑
        </a>
      </div>
    </footer>
  )
}
