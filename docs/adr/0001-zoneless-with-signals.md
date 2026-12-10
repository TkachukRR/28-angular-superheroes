# ADR 0001: Zoneless change detection with signals

- Status: accepted
- Date: 2026-12-10

## Context

The app was written for Angular 15 with zone.js: components and services kept their state in plain fields and changed them in HTTP callbacks, `setTimeout` and `setInterval`. zone.js noticed every async task and re-rendered the whole tree.

After the update to Angular 22 we removed zone.js. The first smoke test failed at once: after sign-in the search page stayed on the spinner, because the HTTP callback set `heroesService.loading = false` and nothing told Angular to re-render. The same applied to the toast that hides after 2 s, the battle countdown and the hero page.

## Decision

- Bootstrap with `provideZonelessChangeDetection()`; zone.js is no longer a dependency.
- State that changes outside a template event lives in signals: `HeroesService` (heroes, loading, recent searches), `UserSessionService` (the signed-in user), the timer, the toast, the battle page. The hero page uses `toSignal` over the route params.
- The user state is replaced immutably (`signal.update(user => ({ ...user, ... }))`), never mutated.
- All components are `OnPush`; ESLint enforces `prefer-on-push-component-change-detection`.

## Consequences

- zone.js (35 kB) is gone from the bundle.
- Fixed a bug that existed on Angular 15: removing a hero on the Favourites page did not remove the card, because the page kept a reference to the old array. With the user state in one signal every view that reads it updates (the smoke test showed 2 → 2 cards before and 2 → 1 after).
- Switching the selected hero updates the other cards on the page without a full-tree check.
- A power-up used down to 0 now disappears from the battle page at once.
