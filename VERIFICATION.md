# V0.2.1 verification — 9 October 2026

## Scope and provenance

Candidate extracted from `one-o-1-v0.2-source.zip` into a separate folder. V0.2 remains available unchanged. Byte comparison against that ZIP confirmed `pages.jsx`, `App.jsx`, `main.jsx`, the base/home/coffee/courts CSS and all three reference photographs are unchanged. All non-root dependency records in the lockfile are identical. Only social links, their small shared-style rule/test, version/Node settings and repository/deployment documentation were added or updated.

## Runtime and install

- Verified runtime: **Node 24.21.0**, npm 11.19.0.
- Fresh `npm ci` from the existing lockfile passed (using the local package cache).
- The current Node version satisfies every Node engine declaration in the lockfile; zero mismatches.
- Full-project declared range: `^22.22.2 || ^24.15.0 || >=26.0.0`.
- Node 24.21.0 is pinned in `.nvmrc` and `.node-version`; `.npmrc` enforces engine compatibility.
- Other declared Node ranges were not executed. The compatibility correction comes from the locked package declarations, particularly jsdom 30.1.2; it is not a cross-version certification.

## Automated tests and build

`npm test`: **10 passed, 0 failed**, one test file. All nine original visitor-journey checks remain; one test verifies both official Instagram destinations, descriptive accessible names and safe announced new-tab behavior.

`npm run build`: **passed**, Vite 7.3.7.

| Output | Uncompressed | Gzip |
| --- | ---: | ---: |
| HTML | 0.58 kB | 0.37 kB |
| CSS | 18.09 kB | 4.96 kB |
| JavaScript | 400.23 kB | 128.19 kB |

The build includes `index.html` and static assets. No top-level `404.html` or Pages Functions are present. There are no deployment credentials or service configuration secrets.

## Direct URL access and browser refresh

Local **production preview**, not the Vite development server:

| Route | Direct HTTP response | Desktop direct + refresh | Mobile direct + refresh |
| --- | --- | --- | --- |
| `/` | 200, React HTML entry | Correct home heading retained | Correct home heading retained |
| `/coffee` | 200, React HTML entry | Correct café heading retained | Correct café heading retained |
| `/courts` | 200, React HTML entry | Correct atCOURT heading retained | Correct atCOURT heading retained |

All six browser refresh checks passed. The recorded before/after headings are in `screenshots/route-refresh-results.json`. This verifies the local production-preview fallback. Cloudflare Pages' documented SPA behavior is described in `DEPLOYMENT.md`; no actual Cloudflare deployment or hosted route test was performed.

## Desktop and mobile captures

Final production build captured at desktop **1366 × 768** and mobile **390 × 844** viewports. Every page was scrolled first so lazy photographs and reveal sections were visible. All six captures reported **no horizontal overflow, all images loaded and zero hidden reveal sections**.

| Page | Desktop full-page dimensions | Mobile full-page dimensions |
| --- | --- | --- |
| Home | 1366 × 2535 | 390 × 3616 |
| Coffee | 1366 × 3028 | 390 × 3804 |
| Courts | 1366 × 2645 | 390 × 3418 |

`home-hero-desktop.jpg` and `instagram-mobile.jpg` are additional viewport details. Visual spot-checks confirmed retained brand/layout styling and the social links in their location-section context.

## Interaction and content checks

- Mobile Enter opens the menu; Escape closes it and restores toggle focus.
- Find us retains the `#visit` anchor and closes the menu.
- Both Instagram hrefs match the owner-supplied URLs; neither account was opened or connected.
- Link accessible names announce the brand and new tab; links use `noopener noreferrer`.
- Reference photos and the conceptual court illustration remain labeled as not the venue.
- The menu retains unconfirmed categories only. Business details, facilities/coaching/community content and bookings remain placeholders; booking remains disabled.
- No browser console errors reported during final production inspection.
- Existing reduced-motion behavior, semantic navigation, route focus and responsive page CSS are preserved.

## Review boundary

No code was pushed, no remote repository or external service was connected, no purchase was made and no site was published. This is a local presentation/deployment candidate. Full screen-reader, cross-browser and hosted Cloudflare testing are not claimed. Client-only route metadata and other existing SEO limits are unchanged.
