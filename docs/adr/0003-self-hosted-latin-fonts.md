# ADR 0003: Self-host the latin font subsets

- Status: accepted
- Date: 2026-12-10

## Context

The header font, Mochiy Pop P One, came from Google Fonts through an `@import` in the header component styles. The Angular build inlines Google Fonts CSS. For this font the CSS has 120+ `@font-face` rules for Japanese subsets, so:

- with the new builder the header component style grew to 102 kB and failed the 4 kB component style budget;
- after moving the import to `index.html`, `index.html` itself grew to 127 kB.

Lighthouse (mobile) gave performance 73 with LCP 5.2 s; the LCP element is the header title.

## Decision

Download only the latin subsets that the app uses (Mochiy Pop P One 18 kB, Roboto variable 43 kB) into `src/assets/fonts`, declare them with `@font-face` in `index.html` and `preload` both files. No requests to Google Fonts.

## Consequences

- `index.html` 127 kB → 2 kB; Lighthouse performance 73 → 97–98, LCP 5.2 s → 0.6 s.
- No third-party font requests, so no extra DNS/TLS round trips and nothing is sent to Google.
- Characters outside the latin subset (for example Cyrillic) fall back to the system font. The UI is English only.
- Font updates are manual (two files; Mochiy Pop P One is under the SIL Open Font License, Roboto under the SIL Open Font License or Apache 2.0 depending on the release).
