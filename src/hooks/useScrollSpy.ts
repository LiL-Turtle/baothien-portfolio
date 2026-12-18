import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently under a thin band near the top of the
 * viewport, for highlighting the matching nav link. Observes the given element
 * ids and updates as they cross the band.
 */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null)
    if (!els.length || typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids.join(',')])

  return active
}
