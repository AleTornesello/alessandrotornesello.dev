# alessandrotornesello.dev

Personal website: a one-page CV in English and Italian. Built with
[Astro](https://astro.build) as static HTML, styled with the **Tornesello
Glass** design system (the [Solid Glass](https://github.com/deeplethe/solid-glass)
material in plain CSS), animated with [anime.js](https://animejs.com).

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

Deploy the `dist/` folder as the site root. The canonical URL, link-preview
tags, JSON-LD and sitemap all use `https://alessandrotornesello.dev/`, and
`404.html` uses root-relative paths.

## Structure

```
src/
├── i18n/content.ts       # every word on the page, in both languages, and the CV data
├── layouts/Base.astro    # <head>: meta, link previews, JSON-LD, the pre-paint script
├── components/           # one component per design-system component or section
├── pages/                # index (English), it/index (Italian), 404
├── scripts/
│   ├── site.ts           # theme toggle, language memory, scrollspy, mobile menu
│   └── motion.ts         # all animation (anime.js)
└── styles/
    ├── tokens.css        # design tokens, generated from the design system: do not edit by hand
    ├── components.css    # the design system's components (glass material, cards, timeline...)
    └── site.css          # page layout and the motion start states
public/                   # copied as is: fonts, images, favicon, robots, sitemap, manifest
tools/og-image.html       # template for public/assets/og-image.jpg (not deployed)
```

## Editing content

All text lives in `src/i18n/content.ts`: the `en` and `it` dictionaries (same
keys), and the CV lists below them (jobs, education, skills, certifications,
contributions, extras). Names of companies, schools, products and
technologies are written once and not translated. Dates are `YYYY-MM` and are
formatted per language at build time ("Jun 2020", "Giu. 2020").

When the content changes, update `<lastmod>` in `public/sitemap.xml`. If the
current job changes, update `hero.status` in both languages too.

## Languages

Each language is its own static page: `/` (English) and `/it/` (Italian),
linked with `hreflang`. The EN/IT switch in the navigation bar saves the
choice in `localStorage`. Only the English home redirects: to `/it/` when the
saved choice, or failing that the browser's language, is Italian. `404.html`
is a single page that swaps in Italian the same way.

## Design system

Colours, type, spacing, radii and components follow the Tornesello Glass
design system. Its rules, in short:

- Every surface is glass with its finish at the edge (rim of light, hairline,
  shadow), never a gradient across the face. Depth is thickness:
  `tg-panel` < `tg-card` < `tg-popover`.
- The UI is neutral grey. Each section owns one hue (`.is-about`, `.is-work`,
  `.is-edu`, `.is-skills`, `.is-certs`, `.is-contrib`, `.is-extra`) used only
  for small marks: dots, lines, company names, commit hashes.
- Dark is the default. The page follows the system theme until the visitor
  picks one; the choice is saved in `localStorage`.

## Motion

All animation is in `src/scripts/motion.ts`:

- Entrances play once, when a section scrolls into view, and always finish.
- The only loop is the status dots beside "Currently …".
- With `prefers-reduced-motion: reduce` nothing moves.
- Start states (hidden, undrawn) live in `site.css` under `html.motion`. The
  pre-paint script sets that class only when motion is allowed, and removes it
  if the animation script has not started after 3 s. A visitor without
  JavaScript sees the whole page.

anime.js is pinned to an exact version in `package.json`.

## Icons, images and fonts

- Icons: Font Awesome Free symbols in `public/assets/icons.svg` (CC BY 4.0).
  `<Icon name="github" />` inlines one so it takes the text colour.
- Logos are shown at about 2x their displayed size. White logos made for dark
  backgrounds get the dark well (`darkLogo: true` in `content.ts`).
- Fonts: Bricolage Grotesque (display), Geist and Geist Mono, all SIL OFL;
  licences in `public/fonts/`.

## Browser support

The CSS uses `oklch()`, `color-mix()` and media-query range syntax, all
Baseline since 2023.
