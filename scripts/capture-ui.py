"""Capture real application views, without fake roads or fabricated data.
Run from a checked-out repository with Python Playwright and Chromium installed.
python scripts/capture-ui.py
"""
from pathlib import Path
from threading import Thread
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "screenshots"
OUT.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = context.new_page()
        errors = []
        remote = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        def route_request(route):
            if route.request.url.startswith(url + "/"):
                route.continue_()
            else:
                remote.append(route.request.url)
                route.abort()
        page.route("**/*", route_request)
        page.goto(url + "/index.html")
        page.locator("#state option").nth(50).wait_for(state="attached")
        assert page.locator(".state-shape").count() == 51
        assert page.locator("#state option").count() == 51
        assert page.locator("#overview").is_visible()
        assert page.locator("#map").is_hidden()
        assert not remote
        page.locator('[data-state="TX"]').click()
        assert page.locator("#state").input_value() == "TX"
        assert page.locator("#stateName").inner_text() == "Texas"
        page.locator("#state").select_option("AZ")
        page.screenshot(path=str(OUT / "01-national-graphite.png"), full_page=True)
        page.locator("#theme-select").select_option("paper")
        page.screenshot(path=str(OUT / "02-national-paper.png"), full_page=True)
        page.locator("#mode-select").select_option("essential")
        assert page.locator(".inspector").is_hidden()
        page.screenshot(path=str(OUT / "03-essential-paper.png"), full_page=True)
        page.locator("#mode-select").select_option("technical")
        page.locator("#theme-select").select_option("graphite")
        page.screenshot(path=str(OUT / "04-technical-graphite.png"), full_page=True)
        page.locator("#street").click()
        page.wait_for_function("document.getElementById('status').textContent.includes('Detailed map unavailable')")
        assert page.locator("#overview").is_visible()
        page.goto(url + "/offline.html")
        assert page.locator(".state-shape").count() == 51
        assert page.locator("#overview").is_visible()
        page.screenshot(path=str(OUT / "05-offline-national.png"), full_page=True)
        page.locator("#demo").click()
        assert page.locator("#local").is_visible()
        assert page.locator("#map circle").count() == 4
        assert page.locator("#map polyline").count() == 1
        page.locator("#map circle").first.click()
        assert "SYNTHETIC DEMO" in page.locator("#detail").inner_text()
        page.locator("#national").click()
        assert page.locator("#overview").is_visible()
        assert not errors, errors
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(url + "/index.html")
        page.locator("#state option").nth(50).wait_for(state="attached")
        assert page.locator("#overview").is_visible()
        page.screenshot(path=str(OUT / "06-mobile.png"), full_page=True)
        assert not errors, errors
        browser.close()
    print("Browser checks and six actual application screenshots completed.")
finally:
    server.shutdown()
