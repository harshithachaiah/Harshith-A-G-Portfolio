# Harshith Aiyannira Ganesh: Portfolio

Personal portfolio of Harshith (Hash), Software Development Engineer in Test at the BBC.
Built with React 19, Vite, plain CSS and FontAwesome icons. Tests use Vitest and Testing Library.

## Scripts

- `npm run dev` runs the dev server at http://localhost:5173/Harshith-A-G-Portfolio/
- `npm test` runs the smoke tests once (`npm run test:watch` for watch mode)
- `npm run build` creates the production build in `dist/`
- `npm run preview` serves the production build locally
## Hosting (free, GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which installs, tests, builds and
publishes the site to https://harshithachaiah.github.io/Harshith-A-G-Portfolio/.

One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The `base` path in `vite.config.js` must match the repository name.
`npm run deploy` (the `gh-pages` branch method) still works as a manual fallback.

## Structure

```
src/
  data/        All content: profile, experience, skills, projects, quality, journey
  sections/    Page sections (Hero, About, Experience, Skills, Projects, Quality, Journey, Contact, Footer)
  components/  Reusable UI (Navbar, Reveal, GlowCard, Tag, ScrollUI, SectionHeading)
  hooks/       useTheme, useActiveSection, useScrollProgress
  styles/      global.css (tokens, base), layout.css (nav, hero, footer), sections.css
  assets/      Résumé PDF
index.html     SEO, Open Graph and structured-data metadata (Vite entry)
```

## Updating content

Edit the files in `src/data/`. To update the résumé, replace `src/assets/Harshith_AG_SDET.pdf`
(keep the file name, or change the import in `src/data/profile.js`).
Add a `github` or `demo` URL to an entry in `src/data/projects.js` and the matching button appears.
