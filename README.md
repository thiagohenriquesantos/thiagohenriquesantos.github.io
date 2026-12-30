# Thiago Colman — Engineering Portfolio

Bilingual static portfolio built with Astro, TypeScript, and the React integration. The site includes the English and Portuguese home, about, experience, projects, Engineering Playground, Journal, Resume, and Contact pages.

## Node.js version

Use Node.js **22.23.4** locally and in CI. It exceeds the portfolio's original 22.19.0 minimum and is required by the current Astro release. The version is pinned in `.nvmrc` and enforced by `package.json`.

With [nvm](https://github.com/nvm-sh/nvm), install and select the repository version with:

```sh
nvm install
nvm use
node --version
```

GitHub Actions reads `.nvmrc` through `actions/setup-node` in `.github/workflows/pages.yml`, keeping CI on the same Node release.

## Local development

```sh
npm ci
npm run dev
```

## Checks

```sh
npm test
npm run check
npm run lint
npm run build
npm audit
```

`npm test` runs Vitest unit tests and Playwright browser tests. Install the Chromium browser once with `npx playwright install chromium` before running the browser suite locally.

Project cards use a curated repository allowlist. Astro enriches its links with public GitHub metadata during the static build and falls back to `src/data/github-repositories.json` when the API is unavailable. Published pages do not call GitHub at runtime.

## Engineering Journal

Journal entries use the Astro Content Collections schema in `src/content.config.ts` and live under `src/content/journal/en/` and `src/content/journal/pt/`. Add matching locale files with the same `routeSlug` to create a language pair. Set `status: draft` while an article is under review. Drafts and future-dated entries are excluded from public listings and static output. A published entry requires a `publishedAt` date. Article pages derive reading time and their contents navigation from the Markdown body; fenced code blocks use Astro’s Shiki highlighting.

## GitHub Pages

The canonical site origin is `https://portfolio.thiagocolman.com` with the root base path `/`. It remains hosted by the `thiagohenriquesantos.github.io` GitHub Pages repository. The repository's `.nvmrc` pins Node.js `22.23.4`; locally, run `nvm use` before `npm ci`, checks, or builds. The Pages workflow in `.github/workflows/pages.yml` runs linting, unit and browser tests, type checks, and a static build, then deploys the artifact on pushes to `main`. Manual runs are supported and the deploy job is gated to `main`.

To enable Pages in GitHub, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The workflow publishes the static artifact and does not create a `CNAME` file; DNS and custom-domain binding are managed separately from this repository workflow.

## Search visibility and Search Console

Localized pages provide self-canonical URLs, reciprocal `en`/`pt-BR` alternates, page-specific metadata, and structured data. The sitemap at `https://portfolio.thiagocolman.com/sitemap.xml` lists canonical portfolio routes and published Journal articles; draft articles are excluded. The 404 page is marked `noindex,follow`. Social preview images live in `public/images/` as 1200 × 630 PNG files.

To verify Search Console without adding a verification token to the repository:

1. In Google Search Console, choose **Add property → Domain** and enter `thiagocolman.com` (without a scheme or subdomain).
2. Copy the TXT value Google provides. In Cloudflare, select the `thiagocolman.com` zone and add a DNS **TXT** record at the root (`@`) with that value. Keep the existing records unchanged.
3. Return to Search Console and select **Verify** after DNS propagation.
4. Open the verified property’s **Sitemaps** report and submit `https://portfolio.thiagocolman.com/sitemap.xml`.
5. Use **URL inspection** for the English and Portuguese homepages and important routes. If a canonical page is not indexed, review Google’s reported canonical and indexing reason before requesting indexing.
6. Monitor **Page indexing** and **Performance → Search results** for indexing changes, impressions, clicks, queries, and country/device trends.

Cloudflare Web Analytics is an optional privacy-oriented alternative to advertising analytics: it can provide aggregate traffic insights with no cookie-based user profiling, but still adds a third-party analytics request and does not improve rankings. No analytics script is enabled in the portfolio; obtain approval before adding one.

## Profile details to confirm

The public résumé intentionally omits unverified information. To make it more complete, confirm prior employers and roles with dates, XP Inc. employment dates and any additional responsibilities and achievements you want published, plus education and certifications (including institutions and completion dates). No public professional email is configured in the portfolio.

## Resume and contact details

Resume content lives in `src/data/resume.ts` so the English and Portuguese pages stay in sync. It only includes verified work history, impact, skills, and selected projects. The Resume print control opens the browser’s print dialog, where the reader can select Print or Save as PDF. Contact links are in the localized Contact pages; an email link is omitted until a public address is configured.

Astro's production site origin is `https://portfolio.thiagocolman.com` with the root base path `/`.
