# V2.1.0 verification

## Runtime & dependencies

- Verified runtime: **Node.js 24.21.0**, **npm 11.19.0**.
- Stack: React 19, Vite 7.3.7, React Router 7, Motion 12, Lenis smooth scroll, Tailwind CSS v4, Vitest 5.0.3, Testing Library, jsdom 30.1.2.
- All packages installed cleanly from `package-lock.json` (zero paid APIs, zero external account connections).

## Automated tests

`npm test`: **12 passed, 0 failed** (1 test file: `src/tests/App.test.jsx`):

- Renders `/`, `/coffee`, and `/courts` with expected `<h1>`, document title/meta description, and focused `#main`.
- Switches hero flavour environments via pagination tabs, prev/next buttons, and keyboard arrows while keeping the exact headline **“Come for the coffee. Stay for the play.”**
- Renders the **“One destination, two rhythms.”** narrative (`PAUSE`, `PLAY`, `ONE ADDRESS`) and links to `/coffee` and `/courts`.
- Adds hero drinks and menu items into the **Prototype Bag** drawer (`₹285 + ₹325 = ₹610`), confirms honest prototype notice, and closes on `Escape`.
- Renders **Café Philosophy** (`THE BAR`, `THE KITCHEN`, `THE PACE`), **`Jump to Menu (25)`** anchor link, all **25 real Hyderabad menu items**, category filtering (`Hot Coffee` → 4, `All (25)` → 25), and the exact public-listing disclaimer.
- Opens the `/coffee` lookbook gallery lightbox with `REFERENCE PHOTO · NOT OUR VENUE` and closes on `Escape` with focus restoration.
- Renders expanded atCOURT club narrative (`THE COURTS`, `THE COACHING`, `THE COMMUNITY`), honest `TBD`/`PENDING` specs, `CONCEPT PASS · 00`, disabled `Booking link coming soon` button, and Kondapur area-only Maps note.
- Renders **“Stay for a second glass.”** atmosphere section with exact official Instagram URLs (`@oneo1coffee` and `@atcourt.badminton`) and safe announced new-tab attributes.
- Opens mobile menu via keyboard, closes on `Escape`, and restores toggle focus.
- Offers SPA recovery link for unknown routes back to `/`.

## Production build

`npm run build` (**Vite 7.3.7**): passed.

| Output | Uncompressed | Gzip |
| --- | ---: | ---: |
| `dist/index.html` | 1.22 kB | 0.63 kB |
| `dist/assets/index-*.css` | 38.95 kB | 8.75 kB |
| `dist/assets/index-*.js` | 472.80 kB | 151.01 kB |

### Packaged drink assets (`public/drinks/` → `dist/drinks/`)

| Asset | Dimensions | Size |
| --- | ---: | ---: |
| `iced-vanilla-latte.webp` | 631 × 896 | 73.6 kB |
| `orange-coco-coffee.webp` | 708 × 762 | 79.9 kB |
| `banoffee-pie-coffee.webp` | 667 × 847 | 103.1 kB |
| `honey-lime-black.webp` | 576 × 864 | 84.3 kB |

No top-level `404.html`, `_redirects`, or serverless Functions exist in `dist/`.

## Production-preview browser verification (`http://127.0.0.1:4173`)

Captured via headless Google Chrome (CDP) against the **production preview**, scrolling each page to settle lazy images and reveals before capture.

- **Console errors:** `0`
- **Failed HTTP/asset requests:** `0`
- **Direct-route & refresh retention:** **6 / 6 passed** (`/` , `/coffee`, `/courts` at both `1366×768` and `390×844` — recorded in `screenshots/route-refresh-results.json`).

| Capture | Viewport | Full-Page Height | Overflow | Images Loaded |
| --- | --- | ---: | --- | --- |
| `home-desktop.jpg` | 1366 × 768 | 5068 px | None | 6 / 6 |
| `coffee-desktop.jpg` | 1366 × 768 | 4822 px | None | 4 / 4 |
| `courts-desktop.jpg` | 1366 × 768 | 2638 px | None | 1 / 1 |
| `home-mobile.jpg` | 390 × 844 | 7645 px | None | 6 / 6 |
| `coffee-mobile.jpg` | 390 × 844 | 7758 px | None | 4 / 4 |
| `courts-mobile.jpg` | 390 × 844 | 3497 px | None | 1 / 1 |

Additional detail captures:
- `home-hero-desktop.jpg` (`1366×768` opening hero)
- `courts-hero-desktop.jpg` (`1366×768` opening `/courts` fold — `CONCEPT ILLUSTRATION · NOT OUR VENUE` sits cleanly above `768px`)
- `bag-drawer-desktop.jpg` (`1366×768` open Prototype Bag drawer with **Iced Vanilla Latte** + **Chicken Pesto Sourdough**, subtotal `₹610`, and honest prototype disclaimer)

## Limitations & review boundary

- Nothing has been pushed to GitHub, purchased, or deployed.
- Generated beverage WebPs and Unsplash reference photos are illustrative placeholders, not actual venue imagery.
- Real Safari/iOS WebKit hardware testing and Lighthouse throttled-4G Core Web Vitals profiling are not yet performed.
- Initial HTML carries shared landing metadata; client navigation updates route titles/descriptions.
