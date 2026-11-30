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
        page.set_viewport_size({"width": 1440, "height": 900})
        page.goto(url + "/navigation.html")
        assert page.locator("#instruction").inner_text() == "No route selected."
        page.screenshot(path=str(OUT / "07-route-planner.png"), full_page=True)
        calls = []
        def mock_route(req):
            calls.append(req.request.url)
            a, b, c = [-112.47, 34.54], [-112.40, 34.56], [-112.32, 34.59]
            def step(kind, start, end, distance):
                return {"name":"Synthetic test road","distance":distance,"duration":distance/10,"maneuver":{"type":kind,"location":start,"modifier":"right"},"geometry":{"type":"LineString","coordinates":[start,end]}}
            req.fulfill(status=200, headers={"Access-Control-Allow-Origin":"*"}, json={"code":"Ok","routes":[{"geometry":{"type":"LineString","coordinates":[a,b,c]},"distance":16000,"duration":1800,"legs":[{"steps":[step("depart",a,b,8000),step("turn",b,c,8000),step("arrive",c,c,0)]}]}]})
        page.route("https://routing.openstreetmap.de/**", mock_route)
        page.locator("#start").fill("34.54, -112.47")
        page.locator("#end").fill("34.59, -112.32")
        page.locator("#calculate").click()
        assert not calls
        page.locator("#consent").check()
        page.locator("#calculate").click()
        page.wait_for_function("document.getElementById('instruction').textContent.includes('Depart')")
        assert len(calls) == 1
        assert page.locator("#steps tr").count() == 3
        page.locator("#next").click()
        assert "Turn right" in page.locator("#instruction").inner_text()
        page.locator("#previous").click()
        assert "Depart" in page.locator("#instruction").inner_text()
        page.locator("#clear").click()
        assert page.locator("#instruction").inner_text() == "No route selected."
        assert page.locator("#watch").is_disabled()
        assert not errors, errors
        page.unroute("https://routing.openstreetmap.de/**")
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(url + "/navigation.html")
        page.screenshot(path=str(OUT / "08-mobile-route-planner.png"), full_page=True)
        assert not errors, errors
        browser.close()
    print("Browser checks and eight actual application screenshots completed.")
finally:
    server.shutdown()
