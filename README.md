# Personal Portfolio

A polished, static personal portfolio for **Md. Fahim Bin Imam Nahid**, a Software Engineer and Computer Science and Engineering graduate. The site presents verified experience, projects, research, education, awards, skills, and contact information.

Live site: <https://nahidworld.github.io/web-dev-portfolio/>

Full content and design specification: [`PROJECT.md`](./PROJECT.md)

## Technology stack

- React
- TypeScript
- Vite
- Modern CSS with CSS variables
- GitHub Actions + GitHub Pages for static deployment

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git

## Installation

```bash
git clone https://github.com/Nahidworld/web-dev-portfolio.git
cd web-dev-portfolio
npm install
```

## Development

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/web-dev-portfolio/` because the project base path matches GitHub Pages).

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
```

`npm test` runs focused unit tests for pure helper logic.

## Build

```bash
npm run build
```

The static output is written to `dist/`. To test the production build locally:

```bash
npm run preview
```

## Deployment

Deployment is handled by `.github/workflows/deploy.yml` on pushes to `main`:

1. Install dependencies with `npm ci`.
2. Run type checking, tests, and `npm run build`.
3. Publish `dist/` to GitHub Pages with the required `.nojekyll` file.

To use this workflow, the repository's GitHub Pages source must be set to **GitHub Actions**. The Vite base path is `/web-dev-portfolio/` for project-page hosting.

Do not push to `main` without explicit authorization from the repository owner.

## Project structure

```text
src/
  components/    Reusable UI and section components
  data/          Structured, verified site content
  styles/        Global tokens and base styles
  App.tsx        Page composition
  main.tsx       React entry point
public/          Static assets copied verbatim to the build output
resume/          Source resume PDF
.github/         GitHub Pages deployment workflow
```

## Contact

- Email: <fahimbinimam@gmail.com>
- GitHub: <https://github.com/Nahidworld>
- LinkedIn: <https://linkedin.com/in/fahimbinimam>
