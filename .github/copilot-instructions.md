# GitHub Copilot instructions

`AGENTS.md` is the source of truth; read it before any work.

## Your role

- Claude Code is the primary agent. You are a secondary tool: inline completions and chat for the owner, and read-only review of a branch, a PR or the whole code base when asked.
- Do not implement your own review suggestions unless asked.
- Free plan only. If a limit is reached, stop and say so.

## Project

- A superhero battle game: search heroes in the SuperHero API, pick favourites, fight a random opponent, collect power-ups. State lives in `localStorage`.
- Angular 22, TypeScript strict, standalone components, zoneless change detection, signals, OnPush, `inject()`, lazy routes, Reactive Forms, Vitest.

## Review checklist

Report each miss as a finding with file, line, severity (high, medium, low) and a one-line fix:

- Bugs and edge cases in search, favourites, battles, power-ups and the session (expired session, empty favourites, API errors).
- State changed outside a template event must be a signal, replaced immutably, or OnPush views will not update.
- Tests added or updated for changed behavior.
- No zone.js, no `NgModule`, no constructor injection, no inline templates or styles in components.
- Accessibility: labels, keyboard use, contrast.
- README matches the code (features, routes, commands, versions).
- No new dependency without the owner's approval; no secrets (the API token stays out of the repository).

## Checks

Run what applies and report the exact results; never claim a command passed if you did not run it:

`npm run lint` · `npm run format:check` · `npm test -- --watch=false` · `npm run build`
