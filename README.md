# One O 1 Coffee × atCOURT — V0.2.1

A local presentation and deployment candidate, prepared from the V0.2 source ZIP without redesigning the site. The same React/Vite project, routes, reference images and reusable layout form its foundation. No site has been published, and no paid API or business service is connected.

## Start here

1. Install **Node.js 24.21.0**, the tested and pinned version. See the compatibility section below.
2. Open a terminal in this source folder.
3. Run:

```sh
npm ci
npm run dev
```

4. Open the local URL printed in the terminal, normally **http://127.0.0.1:5173**.
5. Use the visible navigation to explore `/`, `/coffee`, and `/courts`.
6. Press **Ctrl+C** to stop the server.

If your npm cache is not writable: `npm ci --cache /tmp/one-o-1-npm-cache`.

## Node.js compatibility — corrected in V0.2.1

Use **Node 24.21.0** for a reproducible local/deployment environment. `.nvmrc` and `.node-version` both pin it; with nvm installed, run `nvm install` and `nvm use` before `npm ci`. Other Node installers can use that exact version directly.

The full locked project (including tests) declares **`^22.22.2 || ^24.15.0 || >=26.0.0`**. That means Node 22 starting at 22.22.2, Node 24 starting at 24.15.0, or Node 26+. Only Node 24.21.0 was exercised for this candidate; the other ranges come from package engine declarations, not a tested version matrix.

| Locked tooling | Declared Node range |
| --- | --- |
| Vite 7.3.7 | `^20.19.0 || >=22.12.0` |
| Vitest 5.0.3 | `^22.12.0 || ^24.0.0 || >=26.0.0` |
| jsdom 30.1.2 | `^22.22.2 || ^24.15.0 || >=26.0.0` |

V0.2's “22.12+ / Node 24 works” advice reflected Vite's requirements and understated the test suite's needs. `.npmrc` now sets `engine-strict=true` so an unsupported version stops at installation with a clear engine message. Dependencies have not been upgraded for this patch.

## Useful commands

```sh
npm test          # Run the ten automated visitor-journey checks
npm run test:watch # Re-run tests while editing
npm run build     # Create the production files in dist/
npm run preview   # Preview that production build locally
npm run format    # Make source formatting consistent
```

`npm run dev` updates the browser while you edit. `npm run preview` uses the last build, so build again after changes. The ZIP omits `node_modules` and `dist`; `npm ci` and `npm run build` recreate them.

## Where things live

```text
src/
  main.jsx          Starts React and BrowserRouter
  App.jsx           Routes, page metadata and route focus handling
  content.js        Replaceable photos, logos, business details and content
  components.jsx    Shared navigation, buttons, images, illustrations and footer
  pages.jsx         Home, Coffee and Courts page compositions
  styles.css        Tailwind entry and five CSS imports
  styles/
    base.css        Color tokens, typography, general rules, reduced motion
    shared.css      Components used across pages and shared responsive rules
    home.css        Hero, brand connection, introduction and brand cards
    coffee.css      Café story, menu placeholders and gallery
    courts.css      atCOURT identity, court illustration and booking section
  tests/
    App.test.jsx    Essential visitor journeys
    setup.js        Test-browser setup
public/             Local reference photos
screenshots/        Six full-page desktop/mobile captures plus a hero detail
CHANGELOG.md        V0.2.1 updates and earlier design changes
VERIFICATION.md     Build, tests, direct routes, refresh and browser QA
DEPLOYMENT.md       Private GitHub preparation and future Cloudflare Pages steps
.nvmrc              Tested Node version for nvm
.node-version       Same Node pin for compatible tools / Pages
.npmrc              Reject incompatible Node versions during installation
```

## Why this structure?

**Pages compose components.** A page describes the order of sections. A component handles a repeated piece, such as a photo or navigation. Changing `Photo` updates captions and loading behavior everywhere; changing `Visit` updates the location section on all three pages.

**Content is data, not scattered markup.** `content.js` holds assets and business facts separately from the layout. Unknown values are `null`, which means “not confirmed.” Components show the appropriate placeholder. This is intentionally a small JavaScript object rather than a CMS, API or database.

**Two palettes, one layout language.** `base.css` defines shared spacing and the coffee/court color tokens. Coffee retains warm ivory, serif headings and deep green. atCOURT uses coral-red, vibrant yellow, italic sports typography, stamps and a shuttle illustration. The shared header/footer, consistent gutters and cup-to-shuttle motif tie the brands together.

**CSS follows the pages.** Each style file has a clear purpose and includes its own larger-screen adjustments. Mobile rules come first. There are no competing V0.1 overrides at the end of a giant stylesheet. Tailwind remains configured for optional small utilities; named CSS keeps the editorial brand layout easy to follow.

**Routes remain simple.** `BrowserRouter` lives in `main.jsx`. `App` declares the pages and a missing-page recovery screen. Tests can supply `MemoryRouter` to exercise navigation without launching a real browser. No global state library is needed.

**Motion is small and optional.** Section reveals use a short, one-time fade/12px movement. Reduced-motion visitors see content immediately, and smooth scrolling/button transitions are disabled. There is no loading screen, parallax or continuously moving ticker.

## Replace assets and business content

Open **`src/content.js`** first.

### Photography

Put an owner-supplied photo in `public/`, then update its asset record:

```js
// Example shape only; use an actual supplied and approved file.
brew: {
  src: '/your-photo.jpg',
  alt: 'An accurate description of the supplied photograph',
  width: 1600,
  height: 1067,
  isReference: false,
  source: 'Owner-supplied',
  license: 'Permission confirmed by owner',
}
```

Use the real image dimensions. Keep `isReference: true` for temporary stock photos: `Photo` automatically displays the reference caption. Set it to `false` only for confirmed venue imagery. Update `source` and `license` to retain provenance. The homepage and café hero share `photos.brew`; change once to update both. `coffee.gallery` lists the photo keys used in the gallery.

### Logos

`brands.coffee.logo` and `brands.courts.logo` are currently `null`, so the header and footer use typographic prototype wordmarks. Add approved logo files to `public/` and set these fields to their paths. `BrandLogo` will use the supplied image and an accessible brand name.

### Business information

Set `location.address`, `hours`, `contact`, and `venueMapUrl` only after confirmation. The current Maps link points to the **Kondapur area**, explicitly not a venue pin. Put approved menu descriptions in `coffee.menu`, and approved facilities/coaching/community copy in `courts.details`.

`courts.bookingUrl` is `null`, so booking stays disabled. Once an official link is supplied, set this field to its HTTPS URL. The section then provides a link to that booking provider; it does not create bookings, fetch slots or invent availability.

Editorial headings and page structure remain in `pages.jsx`; all replaceable business facts and asset settings are in `content.js`. After edits, run `npm test` and `npm run build`, then inspect the relevant pages. Tests intentionally expect the current placeholder state; update those assertions when verified business information replaces it.

## What remains placeholder

The menu has layout categories only, with no invented menu items or prices. Facilities, court count, surface, equipment, coaches, coaching formats, schedules, community activities, address, contacts, opening hours and booking availability remain unconfirmed. No reviews or achievements are presented.

The court illustration is an abstract **concept**, labeled “not our venue.” The coral/yellow identity is preserved from V0.2 and follows the supplied creative direction; no official logo files were supplied. The photos are reference images, not the actual venue.

## Photo provenance

The existing V0.1 stock images are retained locally under the [Unsplash License](https://unsplash.com/license), which permits free download and use, including commercial use. Runtime photo-service requests are unnecessary.

| Local file | Reference source |
| --- | --- |
| `public/coffee.jpg` | https://images.unsplash.com/photo-1442512595331-e89e73853f31 |
| `public/cafe.jpg` | https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb |
| `public/counter.jpg` | https://images.unsplash.com/photo-1511081692775-05d0f180a065 |

`counter.jpg` was named `cup.jpg` in V0.1; it has been renamed and its alt text corrected to match the actual café counter photograph. Replace these references with approved venue assets before release.

## Accessibility and SEO

Semantic headings/landmarks, alt text, visible focus outlines, a skip link, 44px+ navigation controls, menu expanded state, Escape-to-close, focus restoration and route focus management are retained or improved. Reduced-motion behavior is supported. Automated checks supplement manual browser inspection; they are not a full assistive-technology audit.

Client navigation updates titles/descriptions from `content.js`. Initial HTML has the shared landing metadata. There is no confirmed domain, canonical URL, venue schema or sitemap. Before a public release, consider prerendering for route-specific crawler/social metadata. Future static hosting needs an SPA fallback that serves `index.html` for `/coffee`, `/courts` and unknown application paths. No deployment is included in this candidate. See `DEPLOYMENT.md` for the future Cloudflare Pages configuration; it uses Pages’ documented SPA fallback and intentionally includes no top-level `404.html`.

## Presentation and deployment review

See the six full-page JPGs in `screenshots/`: desktop at **1366 × 768** and mobile at **390 × 844** (the capture extends to the full page height). `home-hero-desktop.jpg` shows just the opening laptop view. Review the coral/yellow direction, hero balance and brand relationship before supplying final content.

## Official social links

The owner-supplied Instagram URLs are stored in `brands.coffee.instagram` and `brands.courts.instagram` in `content.js`. Both links appear below the shared location details on every page. Their accessible names identify the brand and announce that they open a new tab. They are ordinary links: no Instagram embed, account connection or tracking script is included.

## Repository status

The source is ready to import into a **private** GitHub repository after review. `.gitignore` excludes dependencies, builds, local secrets, service state, logs and ZIPs; `.gitattributes` normalizes text line endings. Keep the lockfile, source, approved reference assets and review documents tracked. No GitHub repository, remote, push or Cloudflare project was created. See `DEPLOYMENT.md` for the planned steps and the distinction between a private repository and a protected website.
