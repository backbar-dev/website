# The interim landing page

This is a Block build of the owner's Waveform design, approved on 10 December
2026. The homepage and the public guides under `/start/` remain noindex
until the owner approves indexing. The four jobs link to preparation for a
server, access decisions, a local Gas project and checks after deployment.
The examples use fictional people and records. The role guides work without
scripts. The server checklist can remember ticks in the current tab.

Figtree supplies headings, figures and the wordmark. Atkinson Hyperlegible
Next supplies body text, and Source Sans 3 supplies the sailing-club frame.
The three faces and their OFL licences come from Label v0.4.0. The supplied
icon comes from the pending Waveform pack; this site does not depend on that
pack's unmerged contract. `VENDOR.md` records the exact files and sources.

The original Handbook work remains in `draft-content/`, `draft-site.yaml`
and `draft-assets/`. Its layouts, modules and scripts are retained, but the
production configuration does not publish its pages or unused assets. The
landing has its own home layout, partial, stylesheet and API adapter.

The recovery page replays case B of the 30 December trial from recorded
event offsets. The clock shows trial time at double speed. It starts only
on request and stops on a manual step or when the page is hidden. Without
scripts, the full sequence appears in order. No visit triggers a deployment,
a failed request or a write.

## Build and delivery

Run these commands in a clean source checkout with the Hugo version in
`.hugo-version`, Python 3 with PyYAML and Node.js 18 or newer.

```sh
make check build
python3 scripts/landing-bundle.py /path/to/new-candidate
```

Choose a new directory outside the checkout. The exporter writes two items.

- `site/` contains the public files produced by Hugo.
- `BUILD.json` lists the source and exported file hashes, Hugo version and
  asset sources. `source_base` is the checkout's HEAD. Only a clean checkout
  gets a `source_commit`. Staged, unstaged and untracked changes mark the
  candidate as local. Rebuild from the reviewed commit before signing.

The server owner can replace **only** `apps/website/site/` and
`apps/website/BUILD.json` in a server candidate. Keep the surrounding
directory, runtime and routes. The same server also serves South Bay and
the Journal. The older single-site files in `deploy/apps/website/` would
remove those routes.

Check all three sites and review and sign the server candidate before
deployment. The manifest describes a local build. Merging website source
does not publish it.

## Live evidence

`assets/js/landing.js` reads only Monitor's public `summary` JSON route. All other browser assets are same-origin. The server candidate
sets Monitor's existing `SITE_ORIGIN=https://backbar.run`; no Monitor code
change or wildcard CORS is required. This allows that origin on the public
API only and never allows credentials.

The page accepts only fresh API snapshots. It displays measured p95 in ms,
available memory in MiB and declared apps running, never the container count.
The p95 measurement belongs to the collector's recorded window, not an
instantaneous request; its source, timestamp and window are available on the
value's title. Missing or invalid values read “Not yet measured”.

The “Replay a failed update” link opens the three recovery trials.
Each has a date, a source and the limits of the result. It remains available
when Monitor cannot supply live readings and when scripts are off.

A refused, unavailable, stale or malformed summary shows “See the live figures
in Monitor”. That same link works before JavaScript loads and when it is
disabled. No cached, fabricated or placeholder numbers are shipped. Refreshes
stop while the page is hidden, and displayed snapshots expire at their
freshness deadline. The panel reserves space through loading, missing
values and errors. Phone labels and values have room for two lines.

The container sends one strict CSP allowing only same-origin assets and the
exact Monitor connection origin. Fingerprinted assets receive immutable
cache headers; the document and unfingerprinted metadata images revalidate.
Both HTML metadata and HTTP headers retain noindex. The generated outer route
must preserve the app's policy; verify the effective response through it,
not only the container's direct response.

## Acceptance

`make check` runs the build/access/leak checks and the landing's configuration
and metric regression tests. Public repository CI also scans secrets. Local
server checks cover the generated routes, Compose restrictions and smoke test.

Review the rendered page at 1440 px and 390 px against the refreshed reference,
including spacing and padding. Check keyboard focus, all text contrast at
4.5:1, link destinations, metadata, font loads and network destinations.
Record the real fallback state separately from any preview that supplies
proposed CORS headers over real public API responses. A successful local
preview is not evidence of a production deployment. After the owner approves
and deploys the server candidate, repeat the browser check at the real origin.
