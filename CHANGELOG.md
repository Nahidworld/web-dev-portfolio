# Changelog

Significant changes to this project are documented here. Format follows Keep a Changelog conventions where practical.

## [Unreleased]

### Added

- Checkpoint commit `14aa030` preserving the previous HTML/CSS/JavaScript portfolio before the rebuild.
- `PROJECT.md` as the single source of truth for verified content, design, and acceptance criteria.
- `AGENTS.md` with persistent coding and content-integrity instructions.
- `README.md` with setup, development, build, and deployment commands.
- `CHANGELOG.md` for significant project changes.
- Fresh Vite configuration with the `/web-dev-portfolio/` base path and a GitHub Actions Pages deployment workflow.
- Design tokens for the specified light and dark palettes, editorial typography, spacing, and responsive breakpoints.
- Pre-paint theme initialization, persisted preference, system theme detection, and accessible theme toggle.
- Structured content modules for profile data, skills, experience, projects, research, awards, and education.
- All portfolio sections: navigation, hero, about, skills, experience, projects, research, education, awards, contact, and footer.
- Responsive mobile navigation, skip link, semantic landmarks, visible focus states, and reduced-motion support.
- SEO and Open Graph metadata, custom SVG favicon, generated social preview image, `.nojekyll`, and custom `404.html`.
- Verified resume asset served from `public/resume/`, plus optimized local portrait image.
- TypeScript typechecking, focused content/theme tests, and a production build script.
- Cockroach Poker, Task Management API (.NET), Task Management System and Mini Compiler Design project entries.
- A compact "More projects" list for additional work beneath the featured project rows.
- Real project screenshots for Cockroach Poker and Mini Compiler Design, captured from the running application and the project repository.

### Changed

- Replaced the previous HTML/CSS/JavaScript implementation with a React + TypeScript + Vite application.
- Removed obsolete source files and unused legacy assets from the working tree; the previous implementation remains available in Git history.
- Added an accessible darkened accent variant for small light-theme text while retaining the specified accent color for decorative use.
- Restructured the Projects section into five featured rows plus a compact list of additional projects.
- Derived project numbering from display order instead of hardcoded data values.
- Updated content tests to validate project structure and links rather than a fixed project count.
- Reframed the profile's interests around backend and full-stack engineering, system design and project management instead of frontend engineering.
