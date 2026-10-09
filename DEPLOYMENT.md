# Deployment preparation — V0.2.1

**Instructions only. No repository has been created, no code has been pushed, and no hosting/service connection or deployment has occurred. Execute the external steps only after the owner approves.**

## Private GitHub repository preparation

Use this folder as the future repository root (it contains `package.json`), not a parent Codex workspace. There is no Git metadata in the source ZIP.

Keep tracked: `src/`, `public/`, `index.html`, package files including the lockfile, Vite/Vitest configs, Node pins, `.npmrc`, `.gitignore`, `.gitattributes`, documentation and review screenshots. Ignore dependencies, generated `dist/`, coverage, local `.env`/`.dev.vars`, `.wrangler`, logs and ZIPs. There are no required API keys or environment secrets.

After source review, local repository initialization can be done with:

```sh
git init -b main
git add .
git diff --cached --stat
git diff --cached
```

Inspect the staged content before making a commit. After explicit approval to connect GitHub, create a repository with **Private** visibility and connect this folder to it. Do not change the repository to public. No remote URL or push is configured in this candidate.

## Verify locally first

Use **Node 24.21.0** (the pin in `.nvmrc` and `.node-version`). The locked full-project Node ranges are documented in `README.md`. Then:

```sh
npm ci
npm test
npm run build
npm run preview
```

Open the printed preview URL (normally `http://127.0.0.1:4173`). Enter `/`, `/coffee`, and `/courts` directly in the address bar, then refresh each. Each should retain its page, heading and route-specific browser title. Links to menu/booking/location anchors should remain functional. Booking should remain disabled while `courts.bookingUrl` is null.

## Future Cloudflare Pages configuration

These settings are prepared for a later approved **Pages** deployment, not a Workers migration.

| Setting | Value |
| --- | --- |
| Framework preset | React (Vite) |
| Production branch | `main` (when approved and created) |
| Root directory | Repository root, where `package.json` resides |
| Build command | `npm test && npm run build` |
| Build output directory | `dist` |
| Node version | `24.21.0` |
| Node environment override | `NODE_VERSION=24.21.0` for production and previews |
| App environment variables | None |
| Functions / server / database | None |

Pages installs the declared dependencies before running the build command; `npm ci` is the reproducible local install. Keep `package-lock.json` committed. Do not omit development dependencies: the test runner and build tools need them. The Node pin matters because the default Pages Node version may be below the locked test requirements. Cloudflare documents version selection with `NODE_VERSION`, `.nvmrc` and `.node-version`. [Build image reference](https://developers.cloudflare.com/pages/configuration/build-image/), [build settings reference](https://developers.cloudflare.com/pages/configuration/build-configuration/).

After approval, the Git integration flow connects the selected GitHub repository to Pages and configures the build settings. This candidate has no Cloudflare credentials, project ID, domain, deployment token or deploy command. [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/).

## Direct URLs and refresh: why they work

This is a React single-page application. The browser needs `index.html` first, then React Router chooses the page from the URL. An ordinary static server that looks for a physical `/coffee` file may otherwise return 404.

Cloudflare Pages treats a site **without a top-level `404.html`** as an SPA and serves its root entry for unmatched paths. This build intentionally has `dist/index.html`, no `dist/404.html` and no Pages Functions. That built-in fallback supports direct `/coffee` and `/courts` visits and browser refreshes while actual assets are served normally. No catch-all `_redirects` rule is needed. Unknown URLs reach the existing React “Page not found” screen; this client-side screen does not change the HTTP status to 404. [Pages serving/SPA documentation](https://developers.cloudflare.com/pages/configuration/serving-pages/).

Local production-preview route/refresh checks have passed; actual Cloudflare routing can only be verified after an approved deployment. If adding a top-level `404.html`, Functions or another host later, revisit the fallback configuration.

## Private source versus private website

A private GitHub repository controls source access. It does **not** by itself restrict a deployed Pages website. Preview URLs are public by default; Cloudflare documents an optional Access policy for previews. If the review site must be private, obtain approval for the intended access policy and configure it before distributing any deployment URL. Do not assume preview Access protection also covers the production hostname or a future custom domain. No access policy or external account has been configured here. [Preview deployment and Access reference](https://developers.cloudflare.com/pages/configuration/preview-deployments/).

## After an approved deployment

1. Open the deployed root, `/coffee` and `/courts` directly; refresh each and check the correct heading, title and navigation.
2. Confirm CSS/photos load at desktop/mobile sizes, the Instagram destinations remain correct, and focus/menu behavior still works.
3. Check placeholder labels, disabled booking and area-only map disclosure remain visible.
4. Verify any promised access restriction on every relevant hostname, using a signed-out browser.
5. Confirm the public domain before adding canonical/social URLs or a sitemap. Initial HTML currently has shared metadata; client navigation updates route titles/descriptions. No route prerendering is introduced in this patch.

The build is a review candidate, not confirmation of live Cloudflare hosting or approved business content.
