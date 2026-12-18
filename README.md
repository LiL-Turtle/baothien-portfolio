# Bao Thien — Portfolio

Personal portfolio of **Nguyen Ngoc Bao Thien**, Full-stack Software Engineer.
Built with **Vite + React 19 + TypeScript**.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
├─ main.tsx              # app entry, wraps <App/> in <LangProvider>, loads CSS
├─ App.tsx               # composes <Layout> around the page sections
├─ types.ts              # content types
├─ data/
│  ├─ content.ts         # language-independent STRUCTURE + build() merge
│  └─ copy/
│     ├─ types.ts        # Copy / Ui interfaces (the translation shape)
│     └─ en|vi|ko|ja.json  # the translatable TEXT, one file per language
├─ i18n/
│  ├─ lang.ts            # Lang type + LANGS list + default language
│  ├─ LangProvider.tsx   # context, persists choice to localStorage
│  └─ useContent.ts      # useContent() → the active language's content
├─ hooks/                # useTheme, useInView, useScrollSpy
├─ lib/
│  └─ renderRich.tsx     # renders **bold** markers from content strings
├─ components/           # grouped by type, each with an index.ts barrel
│  ├─ layout/            # Layout, Nav, Footer, ScrollProgress
│  ├─ sections/          # Hero, Metrics, Work, Skills, About, Contact, ...
│  ├─ work/              # ProjectCard, ProjectCover, CompanyBadge
│  ├─ ui/                # LangSwitcher, CommandPalette, FramedImage, ...
│  └─ icons/             # BrandIcon (React/TS/Next/Spring/Java) + UI icons
└─ styles/
   ├─ tokens.css         # colour + type tokens (light & dark)
   └─ global.css         # layout and component styles
```

## Editing content

Content is split in two so the same site renders in **English, Vietnamese,
Korean and Japanese**:

- **Text** lives in [`src/data/copy/en.json`](src/data/copy/en.json) and its
  `vi` / `ko` / `ja` siblings — one file per language, same key shape. Edit these
  to change wording. Wrap emphasis in `**double asterisks**`.
- **Structure** (tech keys, tags, icons, ids, email/phone/GitHub) lives once in
  [`src/data/content.ts`](src/data/content.ts); `build()` merges structure + the
  per-language text into `CONTENT`, which `useContent()` resolves to the active
  language.

The JSON is still type-checked at build time: it flows through the `Copy`-typed
`build()`, so a missing or mistyped key fails `npm run build`. Keep the four
files in sync — add a key to one, add it to all. Add or remove a language in
[`src/i18n/lang.ts`](src/i18n/lang.ts) (and its JSON file); the globe switcher in
the nav updates automatically. Default language is set there too.

### Adding another company

Work is grouped by employer. Declare the project *structure* (id, tags, cover)
in `content.ts`, add its *text* (role, period, description, highlights) under
`projects` in each `copy/*.json`, then append the company to the `companies`
array in `build()`. The Work section renders a new group — a company header plus
its project cards — automatically.

## Adding your photo & CV

Drop a square image into `public/` and point `profile.avatar` (set in `build()`
in [`src/data/content.ts`](src/data/content.ts)) at its filename. The profile card
fits it with the shared [`FramedImage`](src/components/ui/FramedImage.tsx) component
(`object-fit: cover`) and falls back to the `BT` monogram if the file is missing.
Company logos use the same component with `object-fit: contain`.

For the downloadable CV, put the PDF in `public/` and set `profile.cvFile` — the
"Download CV" button in the hero links to it (hidden when unset).

## Theming

Colours are CSS custom properties in `styles/tokens.css`. The site respects the
OS light/dark preference and the header toggle overrides it (saved in
`localStorage`). To change the accent, edit `--accent` (and its dark value).

## Deploying

The build is a static site in `dist/`. It works on any static host
(Vercel, Netlify, GitHub Pages, Cloudflare Pages). `base: './'` in
`vite.config.ts` keeps asset paths relative so it also works from a subpath.
