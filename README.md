# Finance Academy

Website of Finance Academy (Tajikistan): IFRS (МСФО), ACCA, CPA and digital
finance training programs for specialists and corporate teams.

A static single-page site built with **React 19 + TypeScript**, bundled with
**Vite**, styled with **Tailwind CSS v4** and **shadcn/ui** components. There
is no backend: all content lives in the source code.

## Requirements

- Node.js 20.19 or newer (Node 22/24 LTS recommended)
- npm (ships with Node.js)

## Commands

```bash
npm install         # install dependencies (once, and after pulling changes)
npm run dev         # dev server at http://localhost:5173 with live reload
npm run build       # production build into dist/
npm run preview     # serve the production build locally
npm run typecheck   # TypeScript check
npm run format      # format src/ with Prettier
```

## Where things live

| Path | What |
|---|---|
| `src/data/content.ts` | All training programs: titles, prices, schedules, modules, outcomes |
| `src/data/partners.ts` | Partner list |
| `src/pages/home.tsx` | Home page |
| `src/pages/programs.tsx` | Programs catalogue (`/programs`) |
| `src/pages/program-detail.tsx` | Single program page (`/programs/:id`) |
| `src/components/layout.tsx` | Header, navigation, footer |
| `src/components/ui/` | shadcn/ui components |
| `src/index.css` | Theme: colors, fonts, Tailwind setup |
| `src/App.tsx` | Routes |
| `public/` | Static files served as-is (images, favicon, robots.txt) |
| `index.html` | HTML shell, page title and meta tags |

## Deployment (GitHub Pages)

The site deploys automatically with GitHub Actions
(`.github/workflows/deploy.yml`): every push to `main` builds the site and
publishes `dist/` to GitHub Pages.

One-time setup on GitHub:

1. Create a repository named `<username>.github.io` (the site is then served at
   `https://<username>.github.io/`).
2. Push this project to its `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.

The first deploy starts on the next push (or run it by hand under
**Actions → Deploy to GitHub Pages → Run workflow**).

How client-side routes work on GitHub Pages: after the build, `index.html` is
copied to `dist/programs/` and to `dist/programs/<id>/` for every course in
`src/data/content.ts`, plus `dist/404.html` as a fallback, so direct links and
page reloads work. This happens automatically in `vite.config.ts`.

Other hosting:

- **Project page** (`https://<username>.github.io/<repo>/`): build with
  `BASE_PATH=/<repo>/` (in the workflow, set `env: BASE_PATH: /<repo>/` on the
  build step). Note that a few header/footer links use absolute `/#about`-style
  paths and would need adjusting.
- **Any other static host** (Netlify, Cloudflare Pages, nginx…): upload `dist/`.
