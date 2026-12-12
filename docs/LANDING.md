# The interim landing page

This is a Block build of the owner's Waveform design, approved on 10 December
2026. It serves one public page at `https://backbar.run/` and remains noindex
until the owner approves indexing. The public links lead to the read-only South Bay site
and the Build Journal. The member view is an
illustration. It offers no sign-in or reservation. Keep the Journal source
link separate from the published Journal and preserve the Monitor fallback.

Figtree supplies headings, figures and the wordmark. Atkinson Hyperlegible
Next supplies body text, and Source Sans 3 supplies the sailing-club frame.
The three faces and their OFL licences come from Label v0.4.0. The supplied
icon comes from the pending Waveform pack; this site does not depend on that
pack's unmerged contract. `VENDOR.md` records the exact files and sources.

The original Handbook work remains in `draft-content/`, `draft-site.yaml`
and `draft-assets/`. Its layouts, modules and scripts are retained, but the
production configuration does not publish its pages or unused assets. The
landing has its own home layout, partial, stylesheet and API adapter.

## Build and delivery

Use the extended Hugo version in `.hugo-version`, Python 3 with PyYAML and
Node.js 18 or newer. The JavaScript tests use Node's built-in test runner;
there are no npm packages. Run:

```sh
make check build
python3 scripts/landing-bundle.py /path/to/new-candidate/apps/website
```

The destination must not exist. The bundle contains the generated site,
a Caddy configuration, the pinned runtime's Compose definition, its public
route and `BUILD.json`. The manifest records source and output SHA-256 hashes,
the source base, asset sources, Hugo version and complete runtime image pin.
It describes a local candidate, not a signed release attestation.

The server owner replaces `apps/holding` with this bundle, includes its
Compose file, runs the canonical route renderer and checks the server
candidate before signing it. The app uses the unused app user `10000:10000` (Machine’s existing-image allocation
range 10000–59999), a
read-only filesystem, dropped capabilities, no host ports and its own
rendered proxy network. It has no secrets or persistent data.

This interim delivery uses the same published, digest-pinned Caddy runtime
as Machine. It does not publish a new app image. A website source merge does
**not** deploy new content: each update needs a fresh Block build and reviewed,
signed server candidate. An automatic source-to-server delivery contract is
still follow-up work; see `LANDING-TRIAL.md`.

`make snippet` remains the ordinary Block static-site registration helper.
For this interim container, use `deploy/apps/website/website.caddy` instead;
its upstream is the app container, not an orchestrator build directory.

## Live evidence

`assets/js/landing.js` reads only Monitor's public `summary` and `records`
JSON routes. All other browser assets are same-origin. The server candidate
sets Monitor's existing `SITE_ORIGIN=https://backbar.run`; no Monitor code
change or wildcard CORS is required. This allows that origin on the public
API only and never allows credentials.

The page accepts only fresh API snapshots. It displays measured p95 in ms,
available memory in MiB and declared apps running, never the container count.
The p95 measurement belongs to the collector's recorded window, not an
instantaneous request; its source, timestamp and window are available on the
value's title. Last restore drill means the latest recorded recovery attempt,
including a failed attempt; it is not a claim that a restore succeeded.
The page shows the age only when the records index reports collected status
and zero refusals. Monitor counts refusals across all topics, so the page
cannot tell whether a missing record was a later attempt. If the index is missing,
incomplete or stale, the drill age reads “Unavailable”. A complete index
with no recorded attempt shows “Not yet measured”. If that index expires first,
only this message changes to “Unavailable”. The other three figures
still use the summary and show “Not yet measured” for missing or invalid values.

A refused, unavailable, stale or malformed summary shows “See the live figures
in Monitor”. That same link works before JavaScript loads and when it is
disabled. If the link has keyboard focus when the figures arrive, it stays
available until focus leaves. The page then shows the figures only if the
latest refresh succeeded and the evidence is still fresh.
No cached, fabricated or placeholder numbers are shipped. Refreshes
stop while the page is hidden, and displayed snapshots expire at their
earliest displayed evidence deadline, including when summary and records
come from different collector snapshots. The panel reserves its space through loading, missing
values and errors; phone labels and values have room for two lines.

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
