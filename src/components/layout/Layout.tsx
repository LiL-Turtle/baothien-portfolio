import type { ReactNode } from 'react'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { ScrollProgress } from './ScrollProgress'
import { CommandPalette } from '@/components/ui'

/**
 * App shell: the chrome that frames every page — scroll progress, sticky nav,
 * footer and the global command palette — wrapped around the page sections
 * passed as `children`. Keeps App.tsx a plain list of top-level sections.
 */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <span id="top" />
      <main>{children}</main>
      <Footer />
      <CommandPalette />
    </>
  )
}
