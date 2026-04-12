# Landing Moises

## Database Schema

- No database schema defined yet.

## Migrations

- No migrations created yet.

## Milestones

- Added first implementation of a full numerology analysis interface in `app/page.tsx` with:
  - Name-based numerology calculations (motivation, impression, expression, karmic lessons, passions)
  - Birthdate-based calculations (life path, personal year, pinnacles, challenges, psychic number, hidden talent)
  - Cross-analysis and synthetic interpretation text generation
  - Tailwind UI blocks for all numerology sections
- Bootstrapped Next.js runtime in this repository to run the page:
  - Added npm scripts in `package.json` (`dev`, `build`, `start`, `lint`)
  - Added `app/layout.tsx` and `app/globals.css`
  - Added TypeScript setup (`tsconfig.json`, `next-env.d.ts`)
  - Added PostCSS + Tailwind integration (`postcss.config.mjs`)
- Repository cleanup for GitHub:
  - Expanded `.gitignore` (`.next/`, `out/`, env files, `*.tsbuildinfo`, etc.)
  - Removed `.next` from Git history index so build output is not pushed

## GitHub (push)

1. On GitHub: **New repository**, empty, no README (avoids merge conflicts).
2. In this folder (PowerShell), replace the URL with yours:

```powershell
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main
```

If `origin` already exists: `git remote set-url origin https://github.com/SEU-USUARIO/SEU-REPO.git` then `git push -u origin main`.

HTTPS login uses a **Personal Access Token** as the password when prompted.
