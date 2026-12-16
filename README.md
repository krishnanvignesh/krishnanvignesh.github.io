# krishnanvignesh.github.io

Personal engineering portfolio and case-study site for Vignesh Anand Krishnan, hosted at [https://krishnanvignesh.github.io/](https://krishnanvignesh.github.io/).

## Architecture

- **Zero-build static stack:** Plain semantic HTML5, CSS custom properties (`site/styles/tokens.css`, `site/styles/main.css`), and vanilla JS (`site/scripts/main.js`). Zero bundler, zero runtime npm dependencies, zero hosting cost.
- **Visual parity:** Shares the obsidian dark/light palette, typography (`Space Grotesk`, `Inter`, `IBM Plex Mono`), and `Simple / Engineer` progressive-disclosure interaction model with [Courtroom](https://krishnanvignesh.github.io/courtroom/).
- **No route collisions:** Project case studies live under `/work/<slug>/` so GitHub Pages project sites like `/courtroom/` continue serving uninterrupted.

## Local Preview & Verification

```bash
# 1. Static structural, link, XML, and secret/PII checks
python3 scripts/verify_site.py

# 2. Local preview
python3 -m http.server 8000 --directory site

# 3. End-to-end Playwright browser tests (theme, depth toggle, filters, Ctrl+K, responsive)
pytest -v tests/test_site_e2e.py
```

## Deployment

Pushing to `main` runs `.github/workflows/pages.yml`, which executes `scripts/verify_site.py` and deploys `site/` directly to GitHub Pages.
