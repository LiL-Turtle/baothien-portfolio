import { useState } from 'react'

/** Copies `text` via the Clipboard API, with a hidden-textarea fallback. */
export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false)

  const flash = () => {
    setDone(true)
    window.setTimeout(() => setDone(false), 1400)
  }

  const fallback = () => {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    } catch {
      /* nothing else we can do */
    }
    flash()
  }

  const onClick = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        flash()
      } else {
        fallback()
      }
    } catch {
      fallback()
    }
  }

  return (
    <button className={done ? 'copy done' : 'copy'} type="button" onClick={onClick}>
      {done ? 'Copied' : 'Copy'}
    </button>
  )
}
