# awesome.zenteomics.com

The website for Awesome Proteomics. It is a static Astro site built from the Markdown in this repository; it holds no list content of its own. To change an entry, a guide, or a workflow, edit the Markdown file. The site follows on the next build.

## What becomes what

| Source                                  | Page                                  |
| --------------------------------------- | ------------------------------------- |
| `README.md` `##` section                | `/list/<section>/`                    |
| `README.md` `###` sub-section           | anchor on its section page            |
| `README.md` entry tags                  | `/tags/<tag>/` and the browse filters |
| `README.md` history                     | `/changes/` and `/feed.xml`           |
| `guides/*.md`                           | `/guides/<name>/`                     |
| `workflows/*.md`                        | `/workflows/<name>/`                  |
| `CONTRIBUTING.md`, `GOVERNANCE.md`, ... | `/contributing/`, `/governance/`, ... |

- `/list.json` exports every entry (name, link, description, section, tags) under the list's CC0 licence. Fields are only ever added, so scripts that read it keep working.
- `/browse/` lists every entry with search, tag filters, a compact view and A-Z sorting. Filtered views keep their state in the URL (`/browse/?q=sage&tag=dda`).
- `/finder/` narrows the list by data type, operating system, interface, licence and task. Tools without a platform mark count as cross-platform.
- Ctrl+K (Cmd+K) opens search on every page. Its index, `/search-index.json`, loads on first use.
- Relative links in the Markdown are rewritten to site routes. `../README.md#dia-tools` becomes `/list/quantitative-proteomics/#dia-tools`. Files the site does not render, such as the templates, link to GitHub.
- A pipeline written as `A -> B -> C`, inline or as a `text` block of `-> step` lines, renders as numbered steps.
- Sections, sub-sections, guides, workflows and documents get their own link-preview image, rendered at build time into `/og/`; the home, about and 404 pages use the site card, `public/og-image.png`.

The README parser is `src/lib/list.ts`, link rewriting `src/lib/links.ts`, the legend `src/lib/tags.ts`, and the history reader `src/lib/history.ts`.

## Checks

The build refuses a README it cannot read as `CONTRIBUTING.md` describes and lists every offending line:

- an entry line not in the form `- [Name](https://link) - Description.`
- a link that is not an absolute http(s) URL
- an unknown tag, a repeated tag, or an entry without a description
- unbalanced brackets or parentheses
- a `Last Verified` date not written like `Q2 2026`
- a link to a README heading that does not exist

`pnpm test` runs the unit tests in `tests/` for the parser, the link rewriting and the HTML sanitizer.

## Security

- Raw HTML in Markdown keeps only inert elements and attributes (`src/lib/safe.ts`); scripts, event handlers, styles, frames and forms are escaped. Links keep only http, https and mailto schemes.
- Every page carries a Content Security Policy without `'unsafe-inline'`. After the build, `integrations/csp-header.mjs` hashes every inline script and style into `dist/_headers`.
- `public/_headers` also sets HSTS, frame, referrer, permissions and cross-origin policies, and caches fingerprinted assets for a year.
- The site loads nothing from other origins: fonts are self-hosted and there are no analytics or third-party scripts.

## Repository facts

`src/data/repo-meta.json` records, for each entry that links to a GitHub repository, whether it is archived, its last commit and its latest release. Entries show archived repositories, the last commit of repositories quiet for two years or more, and the latest release on section pages. Refresh it with:

```sh
GITHUB_TOKEN=$(gh auth token) node scripts/repo-meta.mjs --report report.md
```

## Link health

`src/data/link-health.json` records the links that failed the weekly link check: since when, with what status, and whether they also failed the check before. An entry whose link failed two checks in a row shows a "Link failing" flag, so a host that is down for an afternoon is not reported. `scripts/link-health.mjs` builds the file from lychee's JSON report and refuses to write when more than half the links fail, which points at the runner's network rather than the links. A link that fails on its certificate (expired, or a chain that lacks an intermediate, which browsers still load) is listed in the report under its own heading and never flagged. To run it locally:

```sh
lychee --config lychee.toml --cookie-jar cookies.json --format json --output links.json ../README.md '../guides/*.md' '../workflows/*.md'
node scripts/link-health.mjs links.json --report report.md
```

## Automation

| Workflow      | When                   | What it does                                    |
| ------------- | ---------------------- | ----------------------------------------------- |
| `Site`        | pull requests, `main`  | format, type check, unit tests, build, audit    |
| `Lighthouse`  | pull requests, monthly | 0.95 minimum in each Lighthouse category        |
| `Maintenance` | weekly                 | facts and link health pull request; links issue |
| Dependabot    | weekly npm, monthly CI | grouped dependency updates                      |

- The `Maintenance` workflow opens pull requests with the repository token. GitHub does not start other workflows for those, so run `Site` on them by hand or push a commit before merging.
- It needs "Allow GitHub Actions to create and approve pull requests" enabled under Settings, Actions, General.

## Local development

Node is pinned in `mise.toml` and pnpm in `package.json`. Run every command from `site/`:

```sh
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev      # http://localhost:4321, reloads on Markdown edits
mise exec -- pnpm check    # prettier --check + astro check
mise exec -- pnpm test     # unit tests
mise exec -- pnpm build    # static site in dist/
```

## Brand files

Logos, favicons, and colour tokens are copies from the Zenteomics brand kit. Do not edit them here; replace them with a fresh export from the kit. The names and logos are © Zenteomics, all rights reserved, and not covered by the repository's CC0 dedication.

- `public/brand/awesome-proteomics-*`, `public/favicon.*`, `public/apple-touch-icon.png`: the Awesome Proteomics logo
- `public/brand/zenteomics-*`: the Zenteomics lockup in the footer, crediting the maintainer
- `src/styles/zenteomics-tokens.css`
- `public/og-image.png`, the site's link preview, exported from the kit's `awesome-proteomics` social card

The two tag hues in `src/styles/global.css` (`--tag-data`, `--tag-interface`) are the site's own; they pass the categorical palette checks against both theme surfaces.

## Deployment

Cloudflare Pages builds `main` with these settings:

- Root directory: `site`
- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` set to the version in `mise.toml`
- Custom domain: `awesome.zenteomics.com`

The build reads the README history; on a shallow clone it fetches the rest from the public repository.
