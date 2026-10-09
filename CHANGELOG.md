# V0.2 → V0.2.1

Presentation and deployment preparation from the V0.2 ZIP. The layout, typography, color palettes, routes, responsive rules, motion and content placeholders are retained.

- Corrected full-project Node compatibility to `^22.22.2 || ^24.15.0 || >=26.0.0`, based on the locked test dependencies; pinned the verified Node 24.21.0 in `.nvmrc` and `.node-version` and added npm engine enforcement.
- Added owner-supplied official Instagram links for One O 1 Coffee and atCOURT, with descriptive accessible names and announced new-tab behavior. Stored URLs centrally and reused the existing location section and link styling.
- Added one automated regression test for both Instagram URLs and new-tab attributes; retained all nine existing tests.
- Expanded ignore rules and added consistent Git text/binary handling for a future private repository. No repository or service was connected.
- Added Cloudflare Pages instructions with Node pin, build settings, SPA routing behavior, privacy distinction and a post-deployment smoke-check plan.
- Reinstalled from the lockfile, reran tests/build and checked direct navigation plus browser refresh on all three production-preview routes.
- Recaptured full-page desktop/mobile screenshots for presentation review.

Business information, menu descriptions, venue photography, facilities, coaching and bookings remain unconfirmed. No publication, push, purchase or external-service connection was performed.

---

# V0.1 → V0.2

This is an in-place evolution of the V0.1 React/Vite project, not a replacement project.

| Area | V0.1 | V0.2 |
| --- | --- | --- |
| Coffee identity | Warm ivory, green, editorial serif | Preserved, with more comfortable hero sizing |
| atCOURT identity | Green/lime palette and quiet court graphic | Coral-red courts, vivid yellow accents, italic sports headings, club stamps and expressive shuttle graphics |
| Homepage actions | Primary coffee button and quieter court text link; could sit below short screens | Two clearly labeled, equally prominent buttons; both visible on checked laptop/phone viewports |
| Brand connection | Shared address and text | Small static cup-to-shuttle motif, coral “play” accent and yellow rally tag |
| Menu | Sample descriptions listing unconfirmed offerings | Placeholder categories only; no menu items or prices |
| Content/assets | Paths and business copy spread across components/pages | `content.js` centralizes asset records, logos, metadata and replaceable business content; unknown values stay null |
| Styles | Dense single file and desktop-first overrides | Five formatted CSS files with tokens and mobile-first page/component rules |
| Source readability | Compact single-line JSX | Formatted JSX and explanatory comments; application shell separated from entry point |
| Accessibility | Focus styles, route focus, reduced motion and menu state | Preserved; added Escape-to-close, toggle focus restoration, same-page focus handling and more generous targets |
| Tests | Build and manual QA | Nine automated navigation/rendering/interaction tests plus browser QA |
| Photography | Licensed local stock references | Retained, labeled consistently, provenance centralized, image dimensions/alt text corrected |
| Deliverables | Source, README and hero screenshot | Updated complete source, learning-oriented README, verification report, changelog and six full-page desktop/mobile screenshots |

## Kept intentionally unfinished

Official logos and venue photography have not been supplied. Menu details, prices, address, hours, facilities, coaching, events and the booking provider await confirmation. Booking remains disabled. No reviews, awards, availability or venue photographs were fabricated. The site remains local and unpublished.
