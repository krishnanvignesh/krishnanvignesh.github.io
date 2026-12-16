# krishnanvignesh.github.io

Personal portfolio website for Vignesh Anand Krishnan, hosted at [https://krishnanvignesh.github.io/](https://krishnanvignesh.github.io/).

## Design & Architecture

- **Zero-build vanilla stack:** Plain semantic HTML5, CSS custom properties (`site/styles/tokens.css`, `site/styles/main.css`), and vanilla JS (`site/scripts/board.js`, `site/scripts/main.js`). Zero bundler, zero npm dependencies, `$0/mo` on GitHub Pages.
- **Dual-mode experience:**
  - **Interactive Living Chessboard (`/`)** — a 60fps 2.5D isometric carved-stone chessboard where visitors leap a sculpted Knight across career, project, and gaming landmarks (plus optional legal Knight L-jump rules and a Mate-in-1 chess puzzle).
  - **Clean Editorial Portfolio (`/?view=clean`)** — a one-click recruiter-friendly split-pane view with full career timeline, selected open-source work, education, and dark/warm-paper theme toggle.
- **Zero route collisions:** Leaves `/courtroom/` reserved for the separate `krishnanvignesh/courtroom` GitHub Pages demo.

## Verification

```bash
python3 scripts/verify_site.py
pytest -v tests/test_site_e2e.py
```
