import type { ReactNode } from 'react'

export function SectionHeader({
  kick,
  title,
  note,
  aside,
}: {
  kick: string
  title: string
  note?: string
  /** Custom right-aligned element (e.g. a company badge); wins over `note`. */
  aside?: ReactNode
}) {
  return (
    <div className="sec-head">
      <span className="sec-kick">{kick}</span>
      <h2 className="sec-title">{title}</h2>
      {aside ? (
        <div className="sec-aside">{aside}</div>
      ) : note ? (
        <span className="sec-note">{note}</span>
      ) : null}
    </div>
  )
}
