# Pritam Kumar — Portfolio

A personal portfolio for Pritam Kumar, built with Next.js 16, React 19, Motion, and Tailwind CSS. The visual system uses editorial typography, an interactive orbital hero, scroll motion, responsive project showcases, and detailed case studies.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```

## Content

- Page composition: `app/page.js`; static homepage sections: `app/components/HomeSections.jsx`
- Browser interactions: `app/components/HomeChrome.jsx`, `Hero.jsx`, `SystemExplorer.jsx`, and `EngineeringLab.jsx`
- Project content and case studies: `app/data/projects.js` and `app/projects/[slug]/page.js`
- Captured project interface tour: `app/components/ProjectTour.jsx` and screenshots in `public/`
- Engineering notes: `app/data/notes.js` and `app/notes/[slug]/page.js`
- Interactive system explorer: `app/components/SystemExplorer.jsx`
- Import simulation: `app/components/EngineeringLab.jsx`
- Quick navigation palette (`Ctrl+K` or `⌘K`): `app/components/CommandPalette.jsx`
- Visual styles and responsive layout: `app/globals.css`
- SEO metadata and fonts: `app/layout.js`
- Canonical URL, sitemap, and robots: `app/data/site.js`, `app/sitemap.js`, and `app/robots.js`
- Branded share preview and icon: `app/opengraph-image.js` and `app/icon.svg`
- Resume: `public/pritam-resume.pdf`

Internal American Express work is described with high level diagrams and a clearly labeled local simulation. Public projects link to their repositories and to live deployments when available. The feedback platform hero visual is labeled as an illustration; its case study also includes screenshots of the actual frontend.

All project tours use captured interface screens. Real Estate's hosted Firebase image URLs returned HTTP 402 during review, so its deployment is not presented as a reliable live demo. Once the media storage is repaired, restore the `live` URL in `app/data/projects.js`.

The Vercel Hobby deployment needs no environment variables or database. It serves prebuilt pages and client-side interactions. Push this repository's `main` branch to update the connected Vercel project. GitHub Actions checks lint and build on pushes and pull requests.

The experience section and PDF resume list the American Express role as Jan 2026 to Present. The existing portrait is kept near its native 232 × 295 resolution.
