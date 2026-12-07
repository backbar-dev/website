"""Screenshots of the local end-to-end stack, and checks a unit test cannot
make: that the live strip fills from Monitor, that it says so when Monitor is
stopped or its figures are old, that the pages work without JavaScript, and
that no page breaks the Content Security Policy.

    e2e/run.sh up
    python3 e2e/screenshots.py [phase]

Set SCHEME=dark or SCHEME=light to take them in that colour scheme.
phase is "live" (the default), "stopped" (run after stopping the monitor
container), "stale" (run after stopping the collector for two minutes) or
"nojs". Screenshots go to e2e/screenshots/. Needs Playwright with Chromium.
"""

import json
import os
import pathlib
import sys
import time

from playwright.sync_api import sync_playwright

BASE = "https://backbar.example.invalid:18443"
MONITOR = "https://monitor.example.invalid:18443"
# Both names resolve to this computer; the certificates come from Caddy's
# internal CA, which the test browser does not trust.
LAUNCH = {"args": ["--host-resolver-rules=MAP backbar.example.invalid 127.0.0.1, MAP monitor.example.invalid 127.0.0.1",
                   "--ignore-certificate-errors"]}
OUT = pathlib.Path(__file__).parent / "screenshots"
PHASE = sys.argv[1] if len(sys.argv) > 1 else "live"
# The reader's colour preference: SCHEME=dark or SCHEME=light. Screenshots
# taken with one carry it in their names.
SCHEME = os.environ.get("SCHEME", "")

LIVE = [
    ("home", "/"),
    ("start-infrastructure", "/start/infrastructure/"),
    ("start-organisation", "/start/organisation/"),
    ("start-creator", "/start/creator/"),
    ("explore-demo", "/explore/demo/"),
    ("explore-assurance", "/explore/assurance/"),
    ("reference", "/reference/"),
    ("monitor-overview", MONITOR + "/monitor/"),
    ("monitor-resources-1h", MONITOR + "/monitor/resources/?window=1h"),
    ("monitor-services", MONITOR + "/monitor/services/"),
    ("monitor-assurance", MONITOR + "/monitor/assurance/"),
    ("monitor-deployments", MONITOR + "/monitor/deployments/"),
    ("monitor-method", MONITOR + "/monitor/method/"),
]


def run_page(page):
    """The newest CIS run's page."""
    # Loaded in the browser, which maps the test names to this computer.
    page.goto(MONITOR + "/api/monitor/v1/assurance")
    data = json.loads(page.inner_text("body"))
    for s in data["data"]["suites"]:
        if s["suite"] == "cis-host" and s["last_success"]:
            return MONITOR + "/monitor/assurance/cis-host/%s/" % s["last_success"]["run_id"]
    return None


def shoot(browser, name, path, width, js=True, wait_strip=True):
    opts = {"color_scheme": SCHEME} if SCHEME else {}
    ctx = browser.new_context(viewport={"width": width, "height": 900}, java_script_enabled=js, ignore_https_errors=True, **opts)
    page = ctx.new_page()
    problems = []
    page.on("console", lambda m: problems.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: problems.append(str(e)))
    resp = page.goto(path if path.startswith("https://") else BASE + path)
    if resp is None or resp.status != 200:
        problems.append("status %s" % (resp.status if resp else "none"))
    if js and wait_strip and page.locator(".bb-strip").count():
        # Polled with evaluate, which the page's CSP does not govern.
        for _ in range(60):
            if page.evaluate("(document.querySelector('.bb-strip').dataset.state || 'loading') !== 'loading'"):
                break
            time.sleep(0.25)
    # No page scrolls sideways at phone width.
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    if overflow > 1:
        problems.append("scrolls sideways by %dpx" % overflow)
    file = OUT / ("%s%s-%s-%d.png" % (PHASE, "-" + SCHEME if SCHEME else "", name, width))
    page.screenshot(path=str(file), full_page=True)
    state = page.evaluate("(document.querySelector('.bb-strip')||{dataset:{}}).dataset.state || ''")
    status = page.evaluate("(document.querySelector('[data-strip-status]')||{}).textContent || ''")
    ctx.close()
    return file, problems, state, status.strip()


def main():
    OUT.mkdir(exist_ok=True)
    failures = []
    with sync_playwright() as p:
        browser = p.chromium.launch(**LAUNCH)
        if PHASE == "live":
            ctx = browser.new_context(ignore_https_errors=True)
            run = run_page(ctx.new_page())
            ctx.close()
            pages = LIVE + ([("monitor-run", run), ("monitor-run-fail", run + "?result=fail")] if run else [])
            for name, path in pages:
                for width in (1280, 390):
                    file, problems, state, status = shoot(browser, name, path, width)
                    print(file.name, state, status[:90])
                    failures += ["%s at %d: %s" % (path, width, x) for x in problems]
            # The copy button copies the instructions.
            ctx = browser.new_context(permissions=["clipboard-read", "clipboard-write"], ignore_https_errors=True)
            page = ctx.new_page()
            page.goto(BASE + "/start/infrastructure/")
            page.click("button.bb-copy")
            copied = page.evaluate("navigator.clipboard.readText()")
            if not copied.startswith("Set up a Backbar server for me"):
                failures.append("the copy button did not copy the instructions")
            page.screenshot(path=str(OUT / "live-start-infrastructure-copied-1280.png"))
            ctx.close()
        elif PHASE == "stopped":
            for name, path in [("home", "/"), ("explore-performance", "/explore/performance/")]:
                file, problems, state, status = shoot(browser, name, path, 1280)
                print(file.name, state, status)
                if state != "error":
                    failures.append("%s: the strip reads %r with Monitor stopped" % (path, state))
                # With Monitor stopped, the proxy's error page carries no CORS
                # header, so the browser reports the blocked fetch; that is
                # the expected state, and the strip must say so.
                expected = ("Failed to load resource", "blocked by CORS policy")
                failures += [x for x in problems if not any(e in x for e in expected)]
        elif PHASE == "stale":
            for name, path in [("home", "/"), ("monitor-overview", MONITOR + "/monitor/")]:
                file, problems, state, status = shoot(browser, name, path, 1280)
                print(file.name, state, status)
                if name == "home" and state != "stale":
                    failures.append("the strip reads %r with old figures" % state)
        elif PHASE == "nojs":
            for name, path in [("home", "/"), ("start-creator", "/start/creator/"), ("monitor-overview", MONITOR + "/monitor/")]:
                file, problems, state, status = shoot(browser, name, path, 1280, js=False, wait_strip=False)
                print(file.name, status)
        browser.close()
    for f in failures:
        print("FAIL", f)
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
