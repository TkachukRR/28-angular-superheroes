# Angular Superheroes

![Preview](.github/preview.png)

A superhero battle game built with Angular 15. Find heroes through the public [SuperHero API](https://www.superheroapi.com), pick a favourite, fight a random opponent and collect power-ups. Your battle history is saved.

**Live demo:** https://tkachukrr.github.io/superheroes/

## Features

- **Hero search by name** against the SuperHero API. Keeps your last 5 searches and has an on-screen letter keyboard.
- **Hero details page** (`/hero-info/:heroName`) with each hero's power stats.
- **Favourite heroes.** Pick the hero you'll fight with.
- **Battles.** Your hero fights a random opponent (one of the API's IDs 1–731). Each side's power is the sum of its power stats plus a random bonus. A countdown timer runs before the winner is shown.
- **Power-ups.** A win can earn power-ups such as Mjolnir, Flash boots or Captain America shield. Each one adds +10 to a power stat before a fight.
- **Battle history.** A table that you can sort by hero, date, opponent or result.
- **Login and session.** Users and sessions are kept in `localStorage`, and a session expires after 1 hour. The demo registers and signs in a demo user automatically.
- **Route guards.** `AuthGuard` protects the user pages. `CheckFavouritesGuard` blocks the battle page until a hero is chosen.
- **Custom email validators** (`supportsDomains`, `maxLengthAfterAt`, `allowedDotsBeforeAt`) in `shared/custom.validators.ts`. The demo login skips validation so it can sign in automatically.
- **Message window** for success and warning notifications.

## Tech stack

| Library | Version |
|---|---|
| [Angular](https://angular.dev) (NgModules, Router, Reactive Forms, HttpClient) | 15.1 |
| [TypeScript](https://www.typescriptlang.org) | 4.9 |
| [RxJS](https://rxjs.dev) | 7.8 |
| ESLint (`@angular-eslint` 14.4) + Prettier 2 | |
| Karma + Jasmine (unit tests) | 6.4 / 4.5 |

## Getting started

```bash
npm install --legacy-peer-deps   # @angular-eslint 14 declares a peer of @angular/cli <15
cp src/environments/environment.example.ts src/environments/environment.ts
# then paste your SuperHero API token into environment.ts
npm start              # ng serve, then open http://localhost:4200/
npm run build          # production build into dist/
npm test               # unit tests (Karma)
npm run lint           # ESLint
```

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

## License

[MIT](LICENSE)
