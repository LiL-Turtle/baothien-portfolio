export type Lang = 'en' | 'vi' | 'ko' | 'ja'

/** Languages offered in the switcher, in display order. */
export const LANGS: { code: Lang; native: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'vi', native: 'Tiếng Việt' },
  { code: 'ko', native: '한국어' },
  { code: 'ja', native: '日本語' },
]

export const DEFAULT_LANG: Lang = 'en'
