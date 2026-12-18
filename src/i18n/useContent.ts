import { CONTENT } from '@/data/content'
import { useLang } from './LangProvider'

/** Returns the whole content tree already resolved to the active language. */
export function useContent() {
  const { lang } = useLang()
  return CONTENT[lang]
}
