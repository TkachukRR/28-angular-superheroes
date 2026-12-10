# ADR 0002: Standalone components and lazy-loaded routes

- Status: accepted
- Date: 2026-12-10

## Context

All 19 components were declared in one `AppModule` and every page was in the initial bundle. After the update to Angular 22 the initial JS + CSS was 428 kB (111 kB transferred), more than on Angular 15 (360 kB).

## Decision

- Run the Angular standalone migration; remove `AppModule` and `AppRoutingModule`. The app starts with `bootstrapApplication` and `app.config.ts`.
- Every route uses `loadComponent`, so each page is its own chunk.
- Guards are `CanActivateFn` functions that return a `UrlTree` instead of navigating themselves.

## Consequences

- Initial bundle 428 kB → 293 kB raw, 111 kB → 79 kB transferred (−28%), together with the removal of zone.js ([ADR 0001](0001-zoneless-with-signals.md)).
- Opening a page for the first time loads its chunk (1–13 kB raw) and, once, a shared 38 kB chunk; a short extra request on a slow connection.
- `inject()` replaces constructor injection; ESLint enforces `prefer-standalone` and `prefer-inject`.
