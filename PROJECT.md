# Project Specification — Personal Portfolio

## Project overview

A single-page personal portfolio for **Md. Fahim Bin Imam Nahid**, a Software Engineer and Computer Science and Engineering graduate. The site presents verified professional experience, projects, research, education, awards, skills, and contact information in a polished, fast, static website.

The repository is a complete rebuild of an earlier HTML/CSS/JavaScript portfolio. The previous implementation is preserved in Git history and at checkpoint commit `14aa030`.

Repository: <https://github.com/Nahidworld/web-dev-portfolio>
Production site: <https://nahidworld.github.io/web-dev-portfolio/>

## Personal brand and positioning

- **Name:** Md. Fahim Bin Imam Nahid
- **Professional title:** Software Engineer
- **Positioning:** A Computer Science and Engineering graduate with experience in backend development, enterprise software, full-stack applications, and machine learning. Particularly interested in backend and full-stack engineering, system design, and project management.
- **Honesty constraint:** Do not exaggerate experience. Do not describe Nahid as an experienced React or frontend specialist. Frontend work (Next.js, Tailwind CSS) remains a supporting skill from the resume. System design and project management are stated as interests only; do not imply certification, formal training, or professional project-management experience.

## Target audience

- Recruiters and engineering hiring teams
- Technical leads looking for backend, full-stack and system-oriented candidates
- Fellow developers and collaborators
- Academic or research contacts interested in machine learning work

The primary goal is to help a visitor quickly understand what Nahid has built, what he has done professionally, and how to contact him.

## Design philosophy

**Minimalist editorial engineering portfolio.**

The design combines restraint and precision: generous whitespace, strong typographic hierarchy, subtle structure, and purposeful interaction. Every element must communicate information or improve usability. Avoid visual noise and generic template patterns.

### Visual direction

- Editorial, publication-like composition
- Asymmetric layouts where they improve hierarchy
- Clear section rhythm with strong headings and restrained accents
- Meaningful hover/focus states and subtle motion
- Consistent light and dark themes
- High-quality presentation of real work without inventing screenshots or case-study details

### Avoid

- Excessive gradients, glassmorphism, glow effects, or floating decorations
- Fake terminal interfaces, animated counters, or fake testimonials
- Generic dashboard layouts and AI-generated illustrations
- Excessive rounded cards or unnecessary scroll animations
- Decorative elements that do not serve the content

## Color palette

### Light theme

| Token | Value |
| --- | --- |
| Background | `#F8F7F4` |
| Surface | `#FFFFFF` |
| Primary text | `#171717` |
| Secondary text | `#737373` |
| Accent | `#B68C5A` |
| Border | `#E7E5E0` |

### Dark theme

| Token | Value |
| --- | --- |
| Background | `#111111` |
| Surface | `#1A1A1A` |
| Primary text | `#F5F5F2` |
| Secondary text | `#A3A3A3` |
| Accent | `#D6AD78` |
| Border | `#303030` |

Color tokens are implemented as CSS variables and consumed throughout the app. Accent color is used sparingly for emphasis and interaction state. A darker `--color-accent-text` derivative (`#8A6232` in light theme) is used for small accent text so it meets WCAG AA contrast while preserving the specified accent for rules, borders and decorative details.

## Typography

- **Editorial headings:** Instrument Serif (preferred), with Playfair Display as a documented fallback option
- **Body:** Inter
- **Technical labels:** JetBrains Mono

Large headings should feel editorial and deliberate, not merely oversized. Use type scale, weight, and spacing to establish hierarchy. Technical labels such as project technologies and section numbering use JetBrains Mono.

## Website sections

1. Navigation — brand, section links, theme toggle, resume link, responsive mobile menu
2. Hero — name/positioning statement, introduction, key facts, primary links, social links, portrait
3. About — concise professional summary and verified personal facts
4. Skills and Technologies — grouped skills without invented proficiency levels
5. Professional Experience — Brain Station 23 role and contributions
6. Projects — five featured projects plus a compact list of additional projects, each with technologies, highlights, real source links, and real screenshots where available
7. Research and Publication — GI research project and publication status
8. Education — B.Sc. at AIUB
9. Awards — Dean's Award and DU AI Challenge ranking
10. Contact — email and social links
11. Footer — copyright and compact links

Content appropriate for structured data (skills, experience, projects, awards, navigation links) lives in `src/data/`, not inside large components.

## Verified personal information

Use only the following verified contact details:

- **Name:** Md. Fahim Bin Imam Nahid
- **Email:** `fahimbinimam@gmail.com`
- **GitHub:** <https://github.com/Nahidworld>
- **LinkedIn:** <https://linkedin.com/in/fahimbinimam>
- **Location:** Bangladesh (resume: Dhaka, Bangladesh)
- **Resume:** `resume/Resume-of-Md-Fahim-Bin-Imam-Nahid.pdf`

The old site contained `mfbinahid@gmail.com` and placeholder social URLs; these are incorrect and must not be carried into the rebuild.

## Professional experience

### Software Engineer Trainee (Java) — Brain Station 23 PLC

**July 2025 – October 2025** · On site, Dhaka, Bangladesh

- Developed backend services using Java Spring Boot.
- Built REST APIs for a Library Management System.
- Contributed to fintech microservices supporting AB Bank and NCC Bank.
- Diagnosed and resolved 30+ production issues using Grafana and log analysis.
- Prepared Root Cause Analysis (RCA) reports.
- Improved issue resolution time by approximately 30%.
- Worked in an Agile environment with stand-ups and sprint planning.

Do not imply a full-time senior role or add responsibilities not present in the resume/user brief.

## Skills

Group skills without percentages or proficiency bars:

- **Programming:** Java, Python, C, C++, C#
- **Backend:** Spring Boot, Node.js, ASP.NET
- **Frontend:** Next.js, Tailwind CSS
- **Databases:** PostgreSQL, MySQL, Microsoft SQL Server (MSSQL)
- **Machine Learning:** Scikit-learn, TensorFlow, Keras

## Projects

The portfolio presents five featured projects in editorial rows and a compact "More projects" list for additional work.

### Featured projects

#### 1. Cockroach Poker

- **Technologies:** Java 21, Spring Boot 4, WebSocket/STOMP, React 18, Vite
- **Highlights:** Real-time multiplayer bluffing card game for 2–6 players; 64 cards across 8 creature types; server-authoritative game rules; REST for room management and STOMP over WebSocket for gameplay; reconnect grace period and room limits
- **Repository:** <https://github.com/Nahidworld/CockroachPoker>
- **Year:** 2026

#### 2. Enhanced Gastrointestinal Disease Classification using Deep Learning

- **Technologies:** Python, TensorFlow, Keras, EfficientNetB3, DenseNet121, InceptionV3
- **Highlights:** Attention-enhanced CNN ensemble; CBAM attention mechanism; feature fusion and texture extraction; Test-Time Augmentation (TTA); Stochastic Weight Averaging (SWA); 97.00% accuracy on Kvasir V2
- **Source:** <https://www.kaggle.com/code/mdfahimbinimamnahid/multi-backbone-gi-classification-tta> (actual link from resume)
- **Publication:** "Enhanced Gastrointestinal Disease Classification via Transfer Learning on Endoscopic Images" — Under Review

#### 3. Catering Service Management System

- **Technologies:** Next.js, NestJS, PostgreSQL, JavaScript, JWT
- **Highlights:** Responsive UI, menu management, authentication and authorization, REST API integration
- **Repository:** <https://github.com/Nahidworld/Culinary>

#### 4. Library Management System

- **Technologies:** Java, Spring Boot, PostgreSQL, JWT
- **Highlights:** Book/user management, borrowing and booking, reviews, REST APIs, role-based access control
- **Repository:** <https://github.com/Nahidworld/lms-backened-23>

#### 5. Task Management API (.NET)

- **Technologies:** C#, ASP.NET Web API 2, Entity Framework 6, Unity, SQL Server
- **Highlights:** Layered Web API, business logic and data access architecture; CRUD endpoints for users, projects and tasks with DTOs; Entity Framework Code First migrations and a sample SQL Server database
- **Repository:** <https://github.com/Nahidworld/Task-Management>
- **Year:** 2026

### Additional projects

#### 6. Bitcoin Price Prediction using Machine Learning

- **Technologies:** Python, Pandas, NumPy, Scikit-learn, Matplotlib
- **Repository:** <https://github.com/Nahidworld/Machine-Learning>

#### 7. Task Management System

- **Technologies:** Java 17, Spring Boot, Spring Data JPA, Hibernate, PostgreSQL, OpenAPI
- **Highlights:** CRUD task lists and tasks with priorities, due dates and statuses; layered controller, service and repository design; validation, global error handling and Swagger UI documentation
- **Repository:** <https://github.com/Nahidworld/Task_Management>
- **Year:** 2025

#### 8. Mini Compiler Design

- **Technologies:** C++
- **Highlights:** Lexical analyzer that classifies keywords, preprocessor headers, identifiers, operators, punctuation and constants; reports invalid identifiers in source input
- **Repository:** <https://github.com/Nahidworld/Mini-Compiler-Design>
- **Year:** 2025

Do not invent live demo URLs, metrics, images, or case-study descriptions for these projects. Project images must be real screenshots captured from the owner's repositories or the running application; never use invented or AI-generated mockups. Live demo links can be added later only after the owner provides verified URLs.

## Education

- **Degree:** B.Sc. in Computer Science and Engineering
- **Institution:** American International University-Bangladesh (AIUB)
- **CGPA:** 3.82 / 4.00
- **Years:** 2022–2025

**Verified-date note:** The resume lists only `2022 - 2025` for this degree. No month or exact graduation date is supplied in the resume or project brief. Display the year range only. Do not invent a date. If a discrepancy or a more precise verified date is provided later, update this specification first.

## Awards

- Dean's Award for academic excellence at AIUB.
- Ranked 17th among 500+ participants in DU AI Challenge: DU Arena Season 1 (University of Dhaka); developed a computer vision model for traffic object detection from drone images.

Do not invent certifications.

## Research and publication

- **Research:** Enhanced Gastrointestinal Disease Classification using Deep Learning
- **Publication:** "Enhanced Gastrointestinal Disease Classification via Transfer Learning on Endoscopic Images"
- **Status:** Under Review

## Technical requirements

- React + TypeScript + Vite
- Modern CSS with CSS variables for design tokens
- Lightweight architecture; no large UI component library
- Native browser capabilities where practical
- Static output compatible with GitHub Pages
- Data-driven content in `src/data/`
- Semantic HTML and accessible components
- No unnecessary dependencies or abstractions

## Accessibility requirements

- WCAG 2.1 AA target for color contrast, focus visibility, and semantics
- Skip link to main content
- Semantic landmarks and heading order
- Accessible theme toggle and mobile navigation with correct ARIA state
- Keyboard-operable interactions with visible focus rings
- Respect `prefers-reduced-motion`
- Alt text for meaningful images; decorative visuals hidden from assistive technology
- Links must describe their destination; no empty `href="#"` links

## SEO requirements

- Descriptive `<title>` and meta description
- Canonical URL for GitHub Pages deployment
- Open Graph title, description, type, URL, and image
- Twitter card metadata
- `lang="en"` and semantic document structure
- Custom favicon and theme color
- Social links with `rel="noopener noreferrer"` where opening in a new tab

## Performance requirements

- Production build tested with `npm run build` and previewed
- Optimized local image assets (WebP where possible) with explicit dimensions
- No runtime dependency on large icon/font libraries; use inline SVG icons
- Limited JavaScript; CSS-first interactions where practical
- No render-blocking external stylesheets beyond self-hosted/font resources
- Avoid layout shift from images and late-loading content

## Deployment requirements

- Static build output in `dist/`
- Vite base path configured for `/web-dev-portfolio/`
- GitHub Actions workflow deploying to GitHub Pages
- `.nojekyll` included in the published output
- Custom `404.html` for GitHub Pages
- No push to remote without explicit user authorization

## Definition of done

- All sections above are implemented with verified content only.
- Both themes work consistently with persistence and system detection.
- Navigation, mobile menu, resume download, email, and social links work.
- Layout works on mobile, tablet, and desktop without horizontal overflow.
- No broken images/links and no browser console errors.
- Reduced-motion preferences are respected.
- SEO and Open Graph metadata are present.
- Production build succeeds and is tested via preview.
- Accessibility checks pass for navigation, focus states, and semantics.
- Meaningful milestone commits are created; nothing is pushed without authorization.
