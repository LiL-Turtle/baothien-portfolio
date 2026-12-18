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
├─ main.tsx              # app entry, mounts <App/>, loads global CSS
├─ App.tsx               # page composition (section order)
├─ types.ts              # content types
├─ data/
│  └─ content.ts         # ALL copy lives here — edit this to update the site
├─ hooks/
│  └─ useTheme.ts        # light/dark toggle, persisted per visitor
├─ lib/
│  └─ renderRich.tsx     # renders **bold** markers from content strings
├─ components/
│  ├─ Nav, Hero, ProfileCard, Metrics, Work, ProjectCard,
│  │  ProjectCover, Skills, About, Contact, Footer, ...
│  └─ icons/             # BrandIcon (React/TS/Next/Spring/Java) + UI icons
└─ styles/
   ├─ tokens.css         # colour + type tokens (light & dark)
   └─ global.css         # layout and component styles
```

## Editing content

Everything shown on the page comes from [`src/data/content.ts`](src/data/content.ts):
profile, metrics, companies (with their projects), skills, languages, education
and contact links. No JSX changes needed to update text — wrap emphasis in
`**double asterisks**`.

### Adding another company

Work is grouped by employer. To add one: declare its projects in a new
`const` array, then append an entry to `companies` with its `name`, `tagline`,
`period`, `logo` (a file in `public/`) and `projects`. The Work section renders
a new group — a company header plus its project cards — automatically.

## Adding your photo & CV

Drop a square image into `public/` and point `profile.avatar` (in
[`src/data/content.ts`](src/data/content.ts)) at its filename. The profile card
fits it with the shared [`FramedImage`](src/components/FramedImage.tsx) component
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
