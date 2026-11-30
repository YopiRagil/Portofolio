<!--
DRAFT for review. Not active yet.
To activate: review/edit, then rename this file to CLAUDE.md (or move it to .claude/CLAUDE.md).
Items marked TODO need your decision before work starts.
-->

# CLAUDE.md — Personal Portfolio Website

## Project overview
Personal portfolio website for Yopi Ragil Permana Putra. Content is based on the owner's CV.
This is a personal project (not a Farmacare product), but Farmacare organization rules still apply
to all work done here.

## Tech stack
- React JS (JavaScript, function components + hooks), as requested by the owner
- Bundler: Vite
- Package manager: npm (commit `package-lock.json`; do not mix with pnpm/yarn)
- Hosting: GitHub Pages (static build; set Vite `base` to the repo name if deployed as a project page)

## Commands
- install — `npm install`
- dev server — `npm run dev`
- build — `npm run build`
- preview build — `npm run preview`
- test/lint — TODO: add once configured (e.g. Vitest, ESLint)

## Project structure
- `src/data/content.js` — all portfolio text (profile, experience, projects, skills, education, links). Edit content here.
- `src/components/` — one React component per section (Header, Hero, About, Experience, Projects, Skills, Education, Footer).
- `src/styles.css` — global styles (light/dark via `prefers-color-scheme`).
- `.github/workflows/deploy.yml` — manual (`workflow_dispatch`) GitHub Pages deploy; never auto-deploys.
- Keep portfolio content (text, projects, experience) separate from layout code so it is easy to edit.

## Content rules
- Source of truth for content is the owner's CV. Do not invent experience, titles, dates,
  metrics, certifications, or project details. If something is unclear or missing, ask.
- Before publishing, the owner must approve which personal details appear on the public site
  (phone number, home address, email, date of birth, etc.). Default: do not publish phone number
  or home address.
- Do not include confidential Farmacare information: internal pricing, contracts, financials,
  customer lists, or non-public product/system details. Describe work at a general, public level.
- Never use real patient, prescription, or customer data in demos, screenshots, or examples.
  Use anonymized or dummy data only (health data is sensitive under UU 27/2022 and PP 33/2026).
- Site language: English only. All site copy must be in English.

## Code conventions
- Code, comments, and commit messages are written in English.
- Prefer simple, accessible, responsive, mobile-first markup (semantic HTML, alt text, good contrast).
- Keep dependencies minimal; justify any new one.
- Optimize images and keep the site fast (target good Lighthouse scores).
- No secrets, tokens, or API keys in code or committed files.

## Testing and verification
- Add or suggest tests for any logic (e.g. forms, i18n, data transforms). Pure static markup does not need tests.
- Before saying work is done, run the build and check the site in a browser (desktop and mobile widths).

## Security and safety (org rules, cannot be relaxed)
- Never open, read, search, or load secret files: `.env`, `.env.*`, `env.sh`, `config.json`,
  `.config.*.json`, `*.pem`, key files, `credentials*`, `~/.aws`, `~/.ssh`, and CI credential files.
  Work from file names and the code that uses the keys.
- Never ask for or repeat passwords, API keys, tokens, or connection strings. If one appears,
  tell the owner to rotate it.
- Never run `sudo`, `rm`, `chmod`, `locate`, or `find /` without explicit approval.
- Never run commands against production. Deploys to GitHub Pages happen only after owner approval.
- GitHub Pages is public: anything in the repo's published output is visible to everyone.
- Contact forms or any backend/auth added later: flag for review and avoid collecting personal data
  without a clear privacy notice.

## Workflow
- Prefer safe, reversible changes; commit in small steps (if/when a git repo is initialized).
- Drafts of public-facing text need owner review before publishing.
- Reply to the owner in their language (Bahasa Indonesia or English).
