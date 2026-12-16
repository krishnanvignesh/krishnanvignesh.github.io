"""End-to-end browser verification for krishnanvignesh.github.io v2."""

from __future__ import annotations

import http.server
import socketserver
import threading
from pathlib import Path
from typing import Iterator

import pytest
from playwright.sync_api import sync_playwright

SITE_DIR = Path(__file__).resolve().parent.parent / "site"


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


def test_board_and_clean_modes_load_cleanly_desktop_and_mobile(site_url: str) -> None:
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

                for route in ("/", "/?view=clean", "/404.html"):
                    resp = page.goto(f"{site_url}{route}", wait_until="domcontentloaded")
                    assert resp is not None and resp.status == 200, f"{route} returned {resp and resp.status}"
                    page.wait_for_timeout(150)
                    overflow = page.evaluate(
                        "() => document.documentElement.scrollWidth - document.documentElement.clientWidth"
                    )
                    assert overflow <= 1, f"{route} has horizontal overflow ({overflow}px) at {width}x{height}"

                assert not console_errors, f"Console errors at {width}x{height}: {console_errors}"
                assert not page_errors, f"Page errors at {width}x{height}: {page_errors}"
                context.close()
        finally:
            browser.close()


def test_interactive_board_recruiter_switch_and_chess_puzzle(site_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        try:
            page = browser.new_page(viewport={"width": 1280, "height": 900})
            page.goto(f"{site_url}/", wait_until="domcontentloaded")
            page.wait_for_timeout(200)

            # 1. Default landing is Interactive Board Mode with visible Recruiter Prompt
            assert page.evaluate("() => document.body.classList.contains('mode-board')")
            assert page.locator("#recruiter-prompt").is_visible()
            assert page.locator("#realm-canvas").is_visible()

            # 2. Switch to Clean Portfolio via Recruiter button
            page.locator("#recruiter-prompt [data-open-clean]").click()
            assert page.evaluate("() => document.body.classList.contains('mode-clean')")
            assert page.locator("#clean-view").is_visible()
            clean_text = page.locator("#clean-view").inner_text()
            for expected in ("Wood Mackenzie", "Delhivery", "Cians Analytics", "Aquevix", "Aon", "Courtroom", "NGO-Farmer-Analysis"):
                assert expected in clean_text, f"Missing expected entry in Clean View: {expected}"

            # 3. Theme toggle persists across reload in Clean View
            page.click("[data-theme-toggle]")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "light"
            page.reload(wait_until="domcontentloaded")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "light"
            page.click("[data-theme-toggle]")
            assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "dark"

            # 4. Solve Mate-in-1 Chess Puzzle (1. Rd8#) inside Clean View + verify square cells aren't squished
            page.locator(".puzzle-details summary").click()
            sq_dims = page.evaluate("""() => {
                const boxes = Array.from(document.querySelectorAll('#clean-chess-mount .mc-sq'))
                    .map(el => el.getBoundingClientRect());
                const widths = boxes.map(b => Math.round(b.width));
                const heights = boxes.map(b => Math.round(b.height));
                return { minW: Math.min(...widths), maxW: Math.max(...widths), minH: Math.min(...heights), maxH: Math.max(...heights) };
            }""")
            assert sq_dims["minW"] == sq_dims["maxW"] == sq_dims["minH"] == sq_dims["maxH"] == 32, f"Squished chess cells: {sq_dims}"
            page.locator('#clean-chess-mount [data-sq="d1"]').click()
            page.locator('#clean-chess-mount [data-sq="d8"]').click()
            assert "Checkmate! 1. Rd8#" in page.locator("#clean-chess-mount .mini-chess-status").inner_text()

            # 5. Return to Interactive Board, toggle Architect <-> War-Knight & Music, capture pieces off board
            page.locator("[data-open-board]").click()
            page.wait_for_timeout(120)
            assert page.evaluate("() => document.body.classList.contains('mode-board')")
            assert page.locator("#hud-progress-count").text_content().strip() == "0 / 8"
            assert "Architect" in page.locator("#toggle-knight-rules").inner_text()
            page.click("#toggle-knight-rules")
            assert page.locator("#toggle-knight-rules").get_attribute("aria-pressed") == "true"
            assert "War-Knight" in page.locator("#toggle-knight-rules").inner_text()
            page.click("#toggle-knight-rules")
            assert page.locator("#toggle-knight-rules").get_attribute("aria-pressed") == "false"

            # Toggle music off and on cleanly
            page.click("#toggle-sound")
            assert "Off" in page.locator("#toggle-sound").inner_text()
            page.click("#toggle-sound")
            assert "On" in page.locator("#toggle-sound").inner_text()

            # Click real rendered Wood Mackenzie monument -> captures off board (Explored 1 / 8)
            pos = page.evaluate("() => window.__vkBoard.getLandmarkScreenPos('woodmac')")
            assert pos is not None
            page.mouse.click(pos["x"], pos["y"])
            page.wait_for_timeout(850)
            assert page.locator("#dossier-drawer.is-open").count() == 1
            assert "Wood Mackenzie" in page.locator("#dossier-title").inner_text()
            assert page.evaluate("() => window.__vkBoard.getCapturedCount()") == 1
            assert page.locator("#hud-progress-count").inner_text().strip() == "1 / 8"
            page.click("#dossier-next")
            page.wait_for_timeout(850)
            assert "Delhivery" in page.locator("#dossier-title").inner_text()
            assert page.evaluate("() => window.__vkBoard.getCapturedCount()") == 2
            page.keyboard.press("Escape")
            page.wait_for_timeout(150)
            assert page.locator("#dossier-drawer.is-open").count() == 0
        finally:
            browser.close()
