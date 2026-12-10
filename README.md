# Angular Superheroes

![Preview](.github/preview.png)

A superhero battle game built with Angular 22 (standalone, zoneless, signals). Find heroes through the public [SuperHero API](https://www.superheroapi.com), pick a favourite, fight a random opponent and collect power-ups. Your battle history is saved.

**Live demo:** https://tkachukrr.github.io/superheroes/

## Features

- **Hero search by name** against the SuperHero API. Keeps your last 5 searches and has an on-screen letter keyboard.
- **Hero details page** (`/hero-info/:heroName`) with each hero's power stats.
- **Favourite heroes.** Pick the hero you'll fight with.
- **Battles.** Your hero fights a random opponent (one of the API's IDs 1–731). Each side's power is the sum of its power stats plus a random bonus. A countdown timer runs before the winner is shown.
- **Power-ups.** A win can earn power-ups such as Mjolnir, Flash boots or Captain America shield. Each one adds +10 to a power stat before a fight.
- **Battle history.** A table that you can sort by hero, date, opponent or result.
- **Login and session.** Users and sessions are kept in `localStorage`, and a session expires after 1 hour. The demo registers and signs in a demo user automatically.
- **Route guards.** `authGuard` protects the user pages. `checkFavouritesGuard` blocks the battle page until a hero is chosen. Every page is lazy-loaded.
- **Custom email validators** (`supportsDomains`, `maxLengthAfterAt`, `allowedDotsBeforeAt`) in `shared/custom.validators.ts`. The demo login skips validation so it can sign in automatically.
- **Message window** for success and warning notifications.

## Problems and solutions

The app was written in 2023 for Angular 15. In December 2026 it was updated to Angular 22 one major version at a time, and these problems came up on the way:

| Problem | Solution |
|---|---|
| Without zone.js the search page stayed on the spinner: HTTP callbacks, the toast timer and the battle countdown changed plain fields, and nothing re-rendered. | State that changes outside a template event lives in signals; all components are OnPush ([ADR 0001](docs/adr/0001-zoneless-with-signals.md)). |
| Removing a hero on the Favourites page did not remove its card (a bug since Angular 15: the page kept the old array). | The signed-in user is one signal, replaced immutably, so every view that reads it updates. |
| On Angular 22 the initial bundle grew from 360 kB to 428 kB; every page was in one `AppModule`. | Standalone components and lazy routes: 293 kB raw, 79 kB transferred ([ADR 0002](docs/adr/0002-lazy-standalone-routes.md)). |
| The build inlined the Google Fonts CSS with 120+ Japanese subsets of the header font: first a 102 kB component style over budget, then a 127 kB `index.html`. Lighthouse performance 73, LCP 5.2 s. | Self-hosted latin subsets (61 kB) with `preload`: performance 97–98, LCP 0.6 s ([ADR 0003](docs/adr/0003-self-hosted-latin-fonts.md)). |
| Lighthouse accessibility 82: the search button had no name, and on phones the User Info / Log out buttons covered the search input; the yellow title had 2:1 contrast on the orange header. | `aria-label`, buttons in the page flow below 768px, darker header (3.4:1). Accessibility 100, pa11y WCAG 2.2 AA passes. |
| The API token was hard-coded in the source. | It is a repository secret written into the build at deploy time; it is still visible in the public bundle, which is accepted for a free demo token ([ADR 0004](docs/adr/0004-api-token-at-deploy-time.md)). |
| Only 3 spec files, Karma, coverage counted only the files the tests imported. | Vitest, 69 tests, coverage over every file in `src/app` (97.7% statements) with a 90% gate in CI. |

## Tech stack

| Library | Version |
|---|---|
| [Angular](https://angular.dev) (standalone components, signals, zoneless, Router, Reactive Forms, HttpClient with fetch) | 22.3 |
| [TypeScript](https://www.typescriptlang.org) | 6.0 |
| [RxJS](https://rxjs.dev) | 7.8 |
| [Vitest](https://vitest.dev) through `ng test` (jsdom) | 5.1 |
| ESLint 10 (`angular-eslint` 22, flat config) + Prettier 3 | |
| Lighthouse CI + pa11y-ci (WCAG 2.2 AA) | |

## Getting started

Node version: see `.nvmrc` (24).

```bash
npm ci
cp src/environments/environment.example.ts src/environments/environment.ts
# then paste your SuperHero API token into environment.ts
npm start                        # ng serve, then open http://localhost:4200/
npm run build                    # production build into dist/browser
npm test -- --watch=false        # unit tests (Vitest)
npm test -- --watch=false --coverage
npm run lint                     # ESLint
npm run format:check             # Prettier
npm run audit:lighthouse         # Lighthouse CI on the production build
```

## Quality checks in CI

- **Checks** (`ci.yml`): gitleaks, Conventional Commits, ESLint, Prettier, Vitest with the coverage gate (90% statements, functions and lines, 85% branches), production build.
- **Quality audits** (`quality.yml`): Lighthouse (3 runs; accessibility and best practices at least 0.9) and pa11y (WCAG 2.2 AA with axe and HTML_CodeSniffer) on the production build.
- Dependabot, monthly and grouped. Kilo and Copilot can audit a PR read-only: `scripts/agents/agent-audit.sh <kilo|copilot> <pr|master>` ([AGENTS.md](AGENTS.md)).

## Routes

| Path | Page |
|---|---|
| `/login` | Sign in |
| `/user/search` | Hero search |
| `/user/info/heroes` | Favourite heroes |
| `/user/info/battles` | Battle history |
| `/user/info/powerups` | Power-ups |
| `/hero-info/:heroName` | Hero details |
| `/battle` | Battle |

## Architecture decisions

- [0001 Zoneless change detection with signals](docs/adr/0001-zoneless-with-signals.md)
- [0002 Standalone components and lazy-loaded routes](docs/adr/0002-lazy-standalone-routes.md)
- [0003 Self-host the latin font subsets](docs/adr/0003-self-hosted-latin-fonts.md)
- [0004 SuperHero API token injected at deploy time](docs/adr/0004-api-token-at-deploy-time.md)

## License

[MIT](LICENSE)
