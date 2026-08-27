# naveen lakkaram · personal site

Next.js 15 + react-three-fiber + Tailwind v4. Static-exported, deployed to Cloudflare Pages.

## branches

- `main`: production. Cloudflare Pages builds from this branch.
- `dev`: active development. Merge/PR into `main` when a change is ready to ship.

## getting started

Requires Node `>=22` (see `engines` in `package.json`) and npm.

```bash
npm install
npm run dev         # next dev, http://localhost:3000
```

No environment variables or secrets are required — the site is fully static
with no backend, database, or API keys.

## architecture

- `app/`: Next.js App Router pages.
  - `app/page.tsx`: landing (lazy r3f hero, scroll content, footer).
  - `app/work/[id]/page.tsx`: individual project detail pages.
  - `app/not-found.tsx`: 404.
- `components/`: hero canvas, scroll-triggered sections, custom cursor, magnetic button, project layouts.
  - `components/scenes/`: react-three-fiber scenes (hero cluster, ribbon, contact blob, fluid particles, infinity mirror). Each is dynamic-imported and gated by `lib/performance.ts`'s device-tier detection, so low-end/reduced-motion visitors get a lighter or static fallback instead of the full WebGL scene.
  - `components/projects/`: per-project layout templates (banner, mosaic, specimen, etc.) used by `app/work/[id]/page.tsx` and `ProjectPanel.tsx`.
  - `components/ProjectsRail.tsx`: desktop (≥1280px) horizontal-scroll projects section; `components/MobileProjectsStack.tsx` is the independent stacked layout used below that breakpoint.
- `lib/`: site identity/contact constants (`site.ts`), project content (`projects.ts`), fonts, and shared scroll/performance helpers.
- `public/`: static assets — icons, manifest, resume PDF, images, `robots.txt`, `sitemap.xml`.

## scripts

```bash
npm run dev        # next dev (defaults to :3000)
npm run build      # static export → out/
npm run lint
npm run typecheck
```

Run `lint` and `typecheck` before opening a PR — both must pass clean.

## deploy

`next.config.mjs` is set to `output: 'export'` so `npm run build` writes a static `out/` directory. Cloudflare Pages serves that directory from the `main` branch; `public/_headers` (basic security headers) is copied through as-is and applies to every route.

## editing project content

Project copy, stack tags, and case-study sections live entirely in
`lib/projects.ts` — add or edit a `Project` entry there rather than touching
`ProjectPanel.tsx` or `MobileProjectsStack.tsx` directly. Only set
`headlineMetric` when there's a real measured result behind the number;
leave it unset rather than inventing a stat.

## credits

- The oil-film ripple effect in the hero (`components/OilFilmRipple.tsx`) is a Canvas2D port of techniques from Pavel Dobryakov's [WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) (MIT). The original is a full GPU fluid sim with pressure projection; this site uses a lighter CPU version inspired by its splatting, advection, and vorticity-confinement approach.

## license

MIT — see `LICENSE`.
