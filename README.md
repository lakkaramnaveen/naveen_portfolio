# naveen lakkaram · personal site

Next.js 15 + react-three-fiber + Tailwind v4. Static-exported, deployed to Cloudflare Pages.

## architecture

- `app/`: Next.js App Router pages.
  - `app/page.tsx`: landing (lazy r3f hero, scroll content, footer).
  - `app/work/[id]/page.tsx`: individual project detail pages.
  - `app/not-found.tsx`: 404.
- `components/`: hero canvas, scroll-triggered sections, custom cursor, magnetic button, project layouts.
  - `components/scenes/`: react-three-fiber scenes (hero cluster, ribbon, contact blob, fluid particles).
  - `components/projects/`: per-project layout templates (banner, mosaic, specimen, etc.) used by `app/work/[id]/page.tsx`.
- `lib/`: site identity/contact constants, fonts, project data, scroll + performance helpers.
- `public/`: static assets — icons, manifest, resume PDF, images.

## scripts

```bash
npm install
npm run dev        # next dev (defaults to :3000)
npm run build      # static export → out/
npm run lint
npm run typecheck
```

## deploy

`next.config.mjs` is set to `output: 'export'` so `npm run build` writes a static `out/` directory. Cloudflare Pages serves that directory.

## credits

- The oil-film ripple effect in the hero (`components/OilFilmRipple.tsx`) is a Canvas2D port of techniques from Pavel Dobryakov's [WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) (MIT). The original is a full GPU fluid sim with pressure projection; this site uses a lighter CPU version inspired by its splatting, advection, and vorticity-confinement approach.

## license

MIT — see `LICENSE`.
