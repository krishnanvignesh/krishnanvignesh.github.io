"""End-to-end browser verification for krishnanvignesh.github.io."""

from __future__ import annotations

import functools
import http.server
import socketserver
import threading
from pathlib import Path
from typing import Iterator

import pytest
from playwright.sync_api import sync_playwright

SITE_DIR = Path(__file__).resolve().parent.parent / "site"

ROUTES = [
    "/",
    "/work/",
    "/work/courtroom/",
    "/work/trading-agents/",
    "/work/ap-agent-harness/",
    "/work/openenv-environments/",
    "/work/oxford-academy/",
    "/notes/",
    "/notes/prompting-is-not-a-guardrail/",
    "/about/",
    "/404.html",
]


@pytest.fixture(scope="module")
def site_url() -> Iterator[str]:
    class QuietServer(socketserver.TCPServer):
        allow_reuse_address = True

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(SITE_DIR), **kwargs)

        def log_message(self, format, *args):  # noqa: A002
            pass

    server = QuietServer(("127.0.0.1", 0), QuietHandler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        server.shutdown()
        server.server_close()


def test_all_routes_load_cleanly_desktop_and_mobile(site_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        try:
            for width, height in [(1280, 900), (375, 812)]:
                context = browser.new_context(viewport={"width": width, "height": height})
                page = context.new_page()
                console_errors: list[str] = []
                page_errors: list[str] = []
                page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: page_errors.append(str(e)))

                for route in ROUTES:
                    resp = page.goto(f"{site_url}{route}", wait_until="domcontentloaded")
                    assert resp is not None and resp.status == 200, f"{route} returned {resp and resp.status}"
                    overflow = page.evaluate(
                        "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                    )
                    assert overflow <= 1, f"{route} has horizontal overflow ({overflow}px) at {width}x{height}"

                assert not console_errors, f"Console errors at {width}x{height}: {console_errors}"
                assert not page_errors, f"Page errors at {width}x{height}: {page_errors}"
                context.close()
        finally:
            browser.close()


def test_interactive_controls_theme_depth_filter_palette(site_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        try:
            page = browser.new_page(viewport={"width": 1280, "height": 900})
            page.goto(f"{site_url}/", wait_until="domcontentloaded")

            # 1. Theme toggle persists across reload
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "dark"
            page.click("[data-theme-toggle]")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "light"
            page.reload(wait_until="domcontentloaded")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "light"
            page.click("[data-theme-toggle]")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "dark"

            # 2. Simple <-> Engineer mode reveals technical invariants
            eng_box = page.locator(".eng-detail").first
            assert not eng_box.is_visible()
            page.click('[data-view-mode="engineer"]')
            assert eng_box.is_visible()
            page.click('[data-view-mode="simple"]')
            assert not eng_box.is_visible()

            # 3. Command palette opens with Ctrl+K and filters
            page.keyboard.press("Control+k")
            palette = page.locator("dialog#cmd-palette")
            assert palette.is_visible()
            page.fill("#cmd-palette .cmd-input", "courtroom")
            items = page.locator("#cmd-palette .cmd-item")
            assert items.count() >= 2
            page.keyboard.press("Escape")
            assert not palette.is_visible()

            # 4. Work page filter toggles OSS vs Private case studies
            page.goto(f"{site_url}/work/", wait_until="domcontentloaded")
            assert page.locator(".project-card:not(.is-hidden)").count() == 5
            page.click('[data-filter="oss"]')
            assert page.locator(".project-card:not(.is-hidden)").count() == 3
            page.click('[data-filter="case-study"]')
            assert page.locator(".project-card:not(.is-hidden)").count() == 2
            page.click('[data-filter="all"]')
            assert page.locator(".project-card:not(.is-hidden)").count() == 5
        finally:
            browser.close()
