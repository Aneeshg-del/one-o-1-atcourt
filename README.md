# One O 1 Coffee × atCOURT — V2.1.0

A local presentation and deployment candidate combining a cinematic, flavour-driven **One O 1 Coffee** showcase with rich editorial storytelling and a distinct **atCOURT Badminton** club page. No site has been published, pushed, or connected to paid APIs, payment processors, or external business services.

## Start here

1. Install **Node.js 24.21.0** (pinned in `.nvmrc` and `.node-version`).
2. Open a terminal in this source folder (the directory containing `package.json`).
3. Run:

```sh
npm ci
npm run dev
```

4. Open the printed local URL, normally **http://127.0.0.1:5173**.
5. Explore `/`, `/coffee`, and `/courts`. Press **Ctrl+C** to stop.

## Node.js compatibility

Full-project declared range: **`^22.22.2 || ^24.15.0 || >=26.0.0`**. Verified runtime: **Node.js 24.21.0** / **npm 11.19.0**. `.npmrc` sets `engine-strict=true`.

## Useful commands

```sh
npm test            # Run all 12 automated visitor-journey tests
npm run test:watch  # Re-run tests while editing
npm run build       # Build production files into dist/
npm run preview     # Preview dist/ locally at http://127.0.0.1:4173
npm run format      # Format source files with Prettier
```

## Key features in V2.1.0

- **Cinematic Flavour Hero (`/`)**: Four real One O 1 Coffee Hyderabad drinks styled in their own flavour worlds — **Iced Vanilla Latte** (`₹285`, Bestseller · `COFFEE`), **Orange Coco Coffee** (`₹375` · `CITRUS`), **Banoffee Pie Coffee** (`₹350` · `GOLDEN`), and **Honey Lime Black** (`₹235` · `HONEY`). Transitions use a `940ms` organic multi-peak SVG `<clipPath>` liquid wave with glossy trailing rim highlights, coordinated product/typography choreography, preloaded transparent WebP images, single-`requestAnimationFrame` pointer parallax, keyboard arrows, mobile swipe, and Pause/Play autoplay.
- **Persistent Exact Headline**: **“Come for the coffee. Stay for the play.”** remains visible above the beverage across every flavour transition.
- **Editorial Storytelling**:
  - **Home (`/`)**: **“One destination, two rhythms.”** (`01 / PAUSE` One O 1 Coffee, `02 / PLAY` atCOURT Badminton, `03 / ONE ADDRESS` Kondapur, Hyderabad).
  - **Coffee (`/coffee`)**: **Café Philosophy** (`01 / THE BAR`, `02 / THE KITCHEN`, `03 / THE PACE`) + **`Jump to Menu (25) ↓`** smooth anchor button + lookbook lightbox.
  - **Courts (`/courts`)**: Expanded **club narrative** (`THE COURTS`, `THE COACHING`, `THE COMMUNITY`), monochrome/volt isometric blueprint fitting cleanly above the `768px` fold, technical specs (`TBD` / `PENDING` / `SOON`), and 3D-tilt `CONCEPT PASS · 00`.
- **25-Item Hyderabad Menu & Prototype Bag (`src/content.js`, `src/cart.jsx`)**:
  - Real sample menu covering *Iced Coffee* (10), *Hot Coffee* (4), *Sandwiches & Mains* (5), and *Desserts & Bakery* (6) with `₹` pricing, Bestseller tags, category filter pills, and the required footnote: *“Sample menu & pricing sourced from public listing — confirm latest in-store.”*
  - Slide-over **Prototype Bag** drawer (`Bag (N)` in the header) with item thumbnails, quantity `+`/`−`, remove, live `₹` subtotal, `Escape` to close, and an explicit notice that no online payment or ordering is connected.
- **Organic Chocolate-Drip Dividers & Atmosphere Section**: Scroll-linked SVG drip transitions flowing between the hero, the warm-cream **“Pick your glass.”** section, and the full-width **“Stay for a second glass.”** interior band (`cafe.jpg` reference photo) with Kondapur area-only Maps link and official Instagram links.

## Where things live

```text
src/
  main.jsx          Starts React and BrowserRouter
  App.jsx           Routes, metadata, scroll-to-top and shared shell
  content.js        Flavour worlds, 25-item menu, assets, URLs and copy
  cart.jsx          Prototype Bag context and subtotal calculation
  liquid.js         Organic SVG liquid wave & chocolate-drip path builders
  motion.jsx        Lenis smooth scroll provider and 3D tilt card
  FlavourHero.jsx   Interactive hero, liquid transitions and pointer parallax
  components.jsx    Header, BagDrawer, LiquidDivider, AtmosphereVisit, Courts blueprint, Footer
  pages.jsx         Home, Coffee and Courts compositions
  styles.css        Tailwind entry + 5 modular CSS files
  styles/
    base.css        Tokens, typography, header, buttons, reduced motion
    hero.css        Flavour hero, display word, motes, liquid layers, controls
    menu.css        Drips, storytelling grids, Pick your glass cards, 25-item menu, lightbox
    sections.css    Atmosphere/Visit band, BagDrawer, footer
    courts.css      atCOURT page, blueprint, specs, pillars, digital pass
  tests/
    App.test.jsx    12 automated visitor-journey tests
    setup.js        Test-browser stubs
public/
  drinks/
    iced-vanilla-latte.webp   (73.6 kB · transparent RGBA cutout · studio concept)
    orange-coco-coffee.webp   (79.9 kB · transparent RGBA cutout · studio concept)
    banoffee-pie-coffee.webp  (103.1 kB · transparent RGBA cutout · studio concept)
    honey-lime-black.webp     (84.3 kB · transparent RGBA cutout · studio concept)
  coffee.jpg        Unsplash café reference photo
  cafe.jpg          Unsplash interior reference photo
  counter.jpg       Unsplash counter reference photo
  favicon.svg       Brand tab icon
screenshots/        Fresh V2.1.0 desktop/mobile captures & route-refresh results
```

## Honest placeholders & asset provenance

- **Generated hero beverages (`public/drinks/*.webp`)**: Illustrative AI studio concept renders clearly labeled on-page as *“Illustrative studio concept · Not actual product photo.”* Replace with verified product photographs before commercial launch.
- **Reference café photos (`public/*.jpg`)**: Local stock images under the [Unsplash License](https://unsplash.com/license), labeled **“REFERENCE PHOTO · NOT OUR VENUE.”**
- **Unconfirmed business details**: Exact street address, GPS venue pin, opening hours, contact phone/email, atCOURT court count, surface type, equipment, coaches, rates, and booking URL remain `null` / `TBD` / `PENDING`. `courts.bookingUrl` stays `null` so booking remains disabled.
- **Official Instagram links**: `https://www.instagram.com/oneo1coffee/` and `https://www.instagram.com/atcourt.badminton/` open safely in new tabs (`target="_blank" rel="noopener noreferrer"`).

## Deliverables & deployment note

Packaged locally (nothing uploaded or deployed):
- `one-o-1-v2.1.0-source.zip` (excludes `node_modules` and `dist`)
- `one-o-1-v2.1.0-build.zip` (contents of `dist/`)
- `one-o-1-v2.1.0-screenshots.zip` (contents of `screenshots/`)

`dist/` intentionally includes `index.html`, static assets, and no top-level `404.html` so future Cloudflare Pages hosting can use automatic SPA fallback (see `DEPLOYMENT.md`).
