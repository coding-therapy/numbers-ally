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

## GitHub — repositório `numbers-ally`

GitHub CLI (`gh`) está instalado nesta máquina. **Criar o repo na tua conta exige login** (não automatizável daqui).

### Opção A — um comando depois do login

Num PowerShell na pasta do projeto:

```powershell
gh auth login
cd "C:\Users\moooi\Documents\Cursor - Repository"
gh repo create numbers-ally --public --source=. --remote=origin --description "Numerologia completa (Next.js)" --push
```

No `gh auth login`, escolhe **GitHub.com** → **HTTPS** → abre o browser e autoriza.

### Opção B — site GitHub + git

1. GitHub → **New repository** → nome `numbers-ally`, vazio (sem README).
2. `git remote add origin https://github.com/TEU-USUARIO/numbers-ally.git`
3. `git push -u origin main`

Nota: foi removido um `origin` placeholder (`SEU-USUARIO/SEU-REPO`) para não bloquear o `gh repo create`.

**Repositório remoto:** https://github.com/coding-therapy/numbers-ally
