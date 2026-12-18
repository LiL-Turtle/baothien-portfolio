import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_LANG, type Lang } from './lang'

const STORAGE_KEY = 'bt-lang'
const VALID = new Set<Lang>(['en', 'vi', 'ko', 'ja'])

function readStored(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v && VALID.has(v as Lang)) return v as Lang
  } catch {
    /* ignore storage failures */
  }
  return DEFAULT_LANG
}

interface LangCtx {
  lang: Lang
  setLang: (l: Lang) => void
}

const Ctx = createContext<LangCtx | null>(null)

/** Holds the active language, persisted per viewer, and syncs `<html lang>`. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStored())

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* ignore storage failures */
    }
  }

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang must be used within <LangProvider>')
  return ctx
}
