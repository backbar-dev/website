"""Run python3 tests/check_metric_layout.py public with Playwright Chromium after a build.

Use local responses only. Check the real adapter and fonts without a running Monitor.
"""
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright


ROOT = Path(sys.argv[1]).resolve()
ORIGIN = "https://backbar.run/"
API = "https://monitor.backbar.run/api/monitor/v1/"
NOW = "2026-01-05T12:00:00Z"


def envelope(data):
    return {
        "schema": "backbar.monitor.api/1",
        "served_at": NOW,
        "snapshot": {"freshness": {"generated_at": NOW, "state": "fresh", "stale_after_seconds": 90}},
        "data": data,
    }


def check(browser, partial):
    context = browser.new_context(service_workers="block")
    summary = {"schema": "backbar.monitor.run/1", "kind": "live measurement"}
    for name, unit, value in [("apps_running", "apps", 2), ("memory_available_mib", "MiB", 1024),
                              ("latency_p95_ms", "ms", 125)]:
        if not partial or unit != "ms":
            summary[name] = {"unit": unit, "value": value, "status": "measured"}
    records = {"status": "collected", "refused": int(partial), "records": [
        {"schema": "backbar.evidence/1", "topic": "drill", "outcome": "pass",
         "observed_at": "2026-01-02T12:00:00Z"}]}

    delayed = []

    def local(route):
        url = route.request.url
        if url in (API + "summary", API + "records"):
            if url.endswith("/summary"):
                delayed.append(route)
                return
            return route.fulfill(json=envelope(records), headers={"Access-Control-Allow-Origin": ORIGIN[:-1]})
        if url.startswith(ORIGIN):
            file = (ROOT / (url[len(ORIGIN):] or "index.html")).resolve()
            if file.is_relative_to(ROOT) and file.is_file():
                return route.fulfill(path=file)
        route.abort()

    context.route("**/*", local)
    page = context.new_page()
    page.clock.set_fixed_time(NOW)
    page.goto(ORIGIN)
    panel = page.locator("#live-panel")
    fallback = page.locator("#live-fallback a")
    for _ in range(20):
        page.keyboard.press("Tab")
        if fallback.evaluate("el => el === document.activeElement"):
            break
    expect(fallback).to_be_focused()
    if len(delayed) != 1:
        raise SystemExit("Expected one pending summary")
    delayed[0].fulfill(json=envelope(summary), headers={"Access-Control-Allow-Origin": ORIGIN[:-1]})
    expected = ["Not yet measured" if partial else "125 ms", "1024 MiB", "2",
                "Unavailable" if partial else "3 days"]
    expect(panel.locator(".wf-value")).to_have_text(expected)
    expect(fallback).to_be_focused()
    expect(panel).to_be_hidden()
    page.keyboard.press("Shift+Tab" if partial else "Tab")
    expect(panel).to_be_visible()
    expect(page.locator(".wf-secondary-action" if partial else ".wf-demo-notice a")).to_be_focused()
    page.evaluate("document.fonts.ready")
    for family in ("Figtree", "Atkinson Hyperlegible Next"):
        if not page.evaluate("family => [...document.fonts].some(f => f.family.toLowerCase() === family.toLowerCase() && f.status === 'loaded')", family):
            raise SystemExit(f"Missing metric font {family}")
    failures = []
    for width in (320, 340, 359, 360, 390, 600, 601, 1040, 1440):
        page.set_viewport_size({"width": width, "height": 844})
        for scale in (100, 200):
            page.evaluate("size => document.documentElement.style.fontSize = size", f"{scale}%")
            issues = panel.evaluate(r"""panel => {
                const errors = [];
                for (const cell of panel.querySelectorAll('.wf-metric-label, .wf-value')) {
                    const range = document.createRange();
                    range.selectNodeContents(cell);
                    const box = cell.getBoundingClientRect();
                    if (range.getClientRects().length > 2 || range.getBoundingClientRect().bottom > box.bottom + 1)
                        errors.push(cell.textContent + ' exceeds reserved space');
                    for (const match of cell.textContent.matchAll(/\S+/g)) {
                        range.setStart(cell.firstChild, match.index);
                        range.setEnd(cell.firstChild, match.index + match[0].length);
                        const word = range.getBoundingClientRect();
                        if (range.getClientRects().length > 1 || word.left < box.left - 1 || word.right > box.right + 1)
                            errors.push(match[0]);
                    }
                }
                return errors;
            }""")
            if issues:
                failures.append((width, scale, issues))
    context.close()
    return failures


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    failures = check(browser, True) + check(browser, False)
    browser.close()
    if failures:
        raise SystemExit(str(failures))
    print("Metric labels and values fit at nine widths and two root font sizes in both states.")
