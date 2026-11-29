# Security

This repository holds a curated list and the code of its website, awesome.zenteomics.com. The site is static: it has no accounts, forms, database, or server code, and it stores nothing about visitors.

## Reporting a vulnerability

Report it privately through [GitHub's vulnerability reporting](https://github.com/zenteomics/awesome-proteomics/security/advisories/new), or email **hello@zenteomics.com** with "Security" in the subject. Please do not open a public issue for a vulnerability. Include the page or file, what you observed, and how to reproduce it. You will get a reply within 7 days.

In scope:

- The website: its pages, headers, and the scripts it serves
- The site's build code in `site/` and the workflows in `.github/workflows/`
- Markdown that renders unsafely on the website, such as raw HTML that gets through the sanitizer

Out of scope:

- Tools and resources the list links to: report those to their own projects
- Broken or outdated links: use the [broken link form](https://github.com/zenteomics/awesome-proteomics/issues/new?template=broken-link.yaml)

## What the site does to stay safe

- A Content Security Policy without `unsafe-inline` or `unsafe-eval`; every inline script and style is allowed by its hash.
- Raw HTML in the Markdown keeps only inert elements and attributes, and links keep only http, https, and mailto.
- No third-party scripts, fonts, or analytics: everything is served from the site itself.
- HSTS, framing, referrer, permissions, and cross-origin policies on every response.
- Workflows run with read-only tokens, except the weekly job that proposes repository facts as a pull request; no workflow runs contributed code with a write token.

Details are in [site/README.md](site/README.md#security).
