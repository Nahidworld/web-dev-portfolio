# Coding Instructions

Persistent instructions for anyone working in this repository, including AI agents.

## Source of truth

- Follow `PROJECT.md` as the source of truth for content, design, and requirements.
- If a request conflicts with `PROJECT.md`, stop and report the conflict before changing code.
- Update `PROJECT.md` first when verified requirements change, then update `CHANGELOG.md`.

## Code quality

- Write clean, maintainable, and reusable code.
- Avoid unnecessary abstractions and premature generalization.
- Avoid unnecessary dependencies; prefer native browser capabilities and small, focused libraries.
- Keep components modular and focused on one responsibility.
- Follow consistent naming conventions used by the existing codebase.
- Avoid duplicated code; prefer one clear implementation over multiple similar ones.
- Keep content in structured data files under `src/data/` where appropriate.

## Content integrity

- Do not invent personal information.
- Do not invent certifications, live demo links, images, metrics, or testimonials.
- Do not add fake statistics or proficiency levels.
- Do not exaggerate professional experience or describe the owner as an experienced React specialist.
- Use the resume and `PROJECT.md` as the only sources for professional claims.
- If information is missing or contradictory, flag it instead of guessing.

## Design and implementation

- Use React, TypeScript, Vite, modern CSS, and CSS variables for design tokens.
- Do not introduce a large UI component library.
- Use semantic HTML and accessible patterns.
- Maintain accessibility in every change: keyboard support, visible focus, meaningful labels, and correct ARIA state.
- Optimize performance: small assets, explicit image dimensions, minimal JavaScript, and no unnecessary render work.
- Respect reduced-motion preferences.
- Do not use generic AI-generated design patterns, fake terminal interfaces, random floating elements, or decorative effects without purpose.

## Workflow

- Test changes before considering a task complete: type checking, production build, and preview where possible.
- Never make unrelated modifications.
- Use meaningful commits for major milestones.
- Never push to a remote without explicit user authorization.
- Never delete or modify `.git`.
- Never run `git reset --hard` or force-push.
- Never silently discard uncommitted changes.
