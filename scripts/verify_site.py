#!/usr/bin/env python3
"""Static site verifier: checks links, HTML structure, XML, secrets, privacy, and route collisions."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"

REQUIRED_PAGES = [
    "index.html",
    "404.html",
]

REQUIRED_ASSETS = [
    "styles/tokens.css",
    "styles/main.css",
    "scripts/board.js",
    "scripts/main.js",
    "favicon.svg",
    "og-card.png",
    "robots.txt",
    "sitemap.xml",
]

FORBIDDEN_PATTERNS = [
    ("GitHub token", re.compile(r"gh[pousr]_[A-Za-z0-9_]{20,}")),
    ("API key", re.compile(r"sk-[A-Za-z0-9\-_]{20,}")),
    ("Private broker/dashboard token", re.compile(r"super-secure-dashboard-token|QF1355|KITE_API_SECRET", re.I)),
    ("Private password", re.compile(r"(?:ADMIN|OWNER)_DEFAULT_PASSWORD|owner123|password123", re.I)),
    ("Private phone number", re.compile(r"919952582236|9873906651")),
    ("Private project leak (TradingAgents/Zerodha/Oxford)", re.compile(r"TradingAgents|Zerodha|Ox-ford", re.I)),
    ("Excluded showcase repo (take-home/hackathon)", re.compile(r"fourx-take-home|ScalerHackathon", re.I)),
]

RAW_MARKDOWN_IN_HTML = re.compile(r'(\*"|`[^`<]+`)')


class PageInspector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.h1_count = 0
        self.has_title = False
        self.has_desc = False
        self.has_canonical = False
        self.has_og_title = False
        self.internal_refs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if tag == "h1":
            self.h1_count += 1
        elif tag == "title":
            self.has_title = True
        elif tag == "meta":
            if attr.get("name") == "description" and attr.get("content"):
                self.has_desc = True
            if attr.get("property") == "og:title" and attr.get("content"):
                self.has_og_title = True
        elif tag == "link":
            if attr.get("rel") == "canonical" and attr.get("href"):
                self.has_canonical = True
            href = attr.get("href") or ""
            if href.startswith("/") and not href.startswith("//"):
                self.internal_refs.append(href)
        elif tag == "a":
            href = attr.get("href") or ""
            if href.startswith("/") and not href.startswith("//"):
                self.internal_refs.append(href)
        elif tag in {"script", "img", "source"}:
            src = attr.get("src") or ""
            if src.startswith("/") and not src.startswith("//"):
                self.internal_refs.append(src)


def resolve_internal(ref: str) -> bool:
    clean = ref.split("#", 1)[0].split("?", 1)[0]
    if not clean:
        return True
    if clean == "/courtroom" or clean.startswith("/courtroom/"):
        return True
    rel = clean.lstrip("/")
    if not rel:
        return (SITE / "index.html").is_file()
    candidate = SITE / rel
    if candidate.is_file():
        return True
    if (candidate / "index.html").is_file():
        return True
    return False


def main() -> int:
    errors: list[str] = []

    if (SITE / "courtroom").exists():
        errors.append("COLLISION: site/courtroom/ must NOT exist (reserved for krishnanvignesh/courtroom Pages)")

    for rel in REQUIRED_PAGES + REQUIRED_ASSETS:
        if not (SITE / rel).is_file():
            errors.append(f"MISSING: site/{rel}")

    if SITE.exists():
        for path in SITE.rglob("*"):
            if not path.is_file() or path.suffix.lower() in {".png", ".jpg", ".webp", ".woff2"}:
                continue
            text = path.read_text(encoding="utf-8", errors="ignore")
            rel = path.relative_to(ROOT).as_posix()
            for label, rx in FORBIDDEN_PATTERNS:
                if rx.search(text):
                    errors.append(f"FORBIDDEN ({label}): {rel}")

    for html_path in sorted(SITE.rglob("*.html")):
        rel = html_path.relative_to(SITE).as_posix()
        raw_html = html_path.read_text(encoding="utf-8")
        if RAW_MARKDOWN_IN_HTML.search(raw_html):
            errors.append(f"HTML ({rel}): leaked raw markdown (*\" or backticks) in HTML")
        inspector = PageInspector()
        inspector.feed(raw_html)
        if inspector.h1_count != 1:
            errors.append(f"HTML ({rel}): expected 1 <h1>, found {inspector.h1_count}")
        if not inspector.has_title:
            errors.append(f"HTML ({rel}): missing <title>")
        if rel != "404.html":
            if not inspector.has_desc:
                errors.append(f"HTML ({rel}): missing meta description")
            if not inspector.has_canonical:
                errors.append(f"HTML ({rel}): missing canonical link")
            if not inspector.has_og_title:
                errors.append(f"HTML ({rel}): missing og:title")
        for ref in inspector.internal_refs:
            if not resolve_internal(ref):
                errors.append(f"BROKEN LINK ({rel}): {ref}")

    for xml_rel in ("sitemap.xml", "favicon.svg"):
        xml_path = SITE / xml_rel
        if xml_path.is_file():
            try:
                ET.parse(xml_path)
            except ET.ParseError as exc:
                errors.append(f"INVALID XML ({xml_rel}): {exc}")

    if errors:
        print(f"SITE VERIFICATION FAILED ({len(errors)} issue(s)):")
        for err in errors:
            print(f"  - {err}")
        return 1

    page_count = len(list(SITE.rglob("*.html")))
    print(f"Site verification PASSED ({page_count} HTML pages, 0 broken links, 0 secret/collision issues).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
