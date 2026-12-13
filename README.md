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

All project tours use captured interface screens. The Real Estate tour was refreshed from its current live deployment. Older sample listings there use clearly labeled illustrative images; the current Cloudinary images were checked in the browser.

The portfolio works on Vercel Hobby without environment variables or a database. Its project guide returns curated, source-linked answers by default. To enable NVIDIA-generated answers, add `NVIDIA_API_KEY` and `PORTFOLIO_AI_ENABLED=true` as server-side Vercel environment variables, then redeploy. `NVIDIA_MODEL` is optional and defaults to `nvidia/nemotron-3.5-lightning-30b-a3b`, which was verified with a live API call. Never add the key to a `NEXT_PUBLIC_*` variable or commit it. The route limits question length, requests per minute, and daily requests in memory. These limits are per server instance and are not a substitute for a shared rate limiter or provider quota controls on a high-traffic deployment. If NVIDIA is unavailable, the guide returns the curated answer.

The SkillUp importer lab is an editable, browser-only teaching model. Choose or edit comma-separated `name,family,level` rows. Run it to validate and compare against the browser's stored records. Dry run previews changes; Apply updates the browser state; repeating the same input finds no changes. Reset restores the initial records. It does not connect to SkillUp or any production data.

GitHub Actions checks lint and build on pushes and pull requests. The connected Vercel project should create a Production deployment for each push to `main`. If its production domain still shows an older commit, check the project's Git integration and create a new deployment from the latest `main` reference; redeploying an old deployment reuses its old source.

The experience section and PDF resume list the American Express role as Jan 2026 to Present. The existing portrait is kept near its native 232 × 295 resolution.
