# Landing build trial — 10 December 2026

The reader's task is to understand Backbar, open its real source or live
Monitor pages, and distinguish measurements from the unopened demonstration.
At desktop and phone widths, the approved copy must remain readable, links
must work, and unavailable evidence must not look measured.

This was a guided build, not a clean-room test. The builder already knew the
Label work and received the owner's landing brief plus a coordinator's
instructions. The original website was based on Block; its entry instructions
led to COPY, CONTENT and DECISIONS, `site.yaml`, vendored assets, `make access`,
`make check` and `make snippet`. They did not lead to a recorded task-based
review, redesign, rerun or upstream feedback loop. Those expectations initially
came from the brief and coordinator.

Block PR #25 then merged commit
`f5231bdf92c2027df2d1450cbc8996dfa60aa619`. Its guidance was selectively adopted
into this site's AGENTS.md, preserving site-specific rules. The revised build
uses its task, observation, revision and repeat-check steps. This is adoption
of a merged commit, not a claim that Block published a tagged release.

| Finding and first result | Revision and repeat check | Ownership and status |
|---|---|---|
| Native instructions lacked a task-based engineering loop and told agents to ask again about decisions already supplied. | Block PR #25 carries forward settled decisions and adds review, rerun and feedback instructions. Adopted here for the refreshed build. | Block guidance merged and locally adopted; this is a guided trial. |
| Block accepted a subdomain label only; the approved address is the apex. | Added the explicit `host: "@"` case consistently to validation, URL generation, local-link resolution and route output. Apex, ordinary subdomain and invalid-host regressions pass. | Local fix; propose the bounded case to Block with these tests. |
| A custom landing layout still published unused theme/module font assets. | Disabled dormant module imports in the production configuration, retaining their source for the full site. The output contains only the three required fonts and licences. | Site decision; document the custom-layout path for Block. |
| The supplied green “03” text was 4.38:1 against white. | Changed only that text from `#1F8A4C` to `#1C8548`; the green card border is unchanged. Rechecked every rendered text/background pair at both widths against 4.5:1. | Local accessibility correction; source design review evidence retained. |
| Canonical compose smoke could not bind 18080 because another local Caddy owned it. | Left that process alone. A separate test-script copy changed only the two test ports to 28080/28443; the smoke passed, including 27 runtime checks with no warnings. | Local test environment; propose documented port overrides to Machine. |
| Browser live evidence needs CORS; production had no SITE_ORIGIN configured. | Used Monitor's existing exact-origin, public-API-only setting in the candidate. Tested allowed and mismatched origins locally; kept the real preview's fallback visible. | Server configuration; final deployed browser acceptance remains outstanding. |
| Independent review found that summary and records can straddle a snapshot rollover, while the timer used only the summary deadline. It also found malformed summary data could appear as all-missing values. | Require the summary object’s actual schema/kind and expire at the earlier displayed-evidence deadline. Targeted regressions cover both snapshot orders, malformed data and genuinely missing measurements. Recheck expiry when a hidden tab becomes visible. | Local API adapter correction; no API or copy changes. |
| The provisional runtime uid 65530 was non-root but outside the existing-image app range. | Selected the first unused uid 10000 in Machine’s 10000–59999 range, checked against every app Compose file; verified the actual runtime and server preflight. | Local registration correction, following the existing-image convention. |
| The initial fallback and live values occupied different heights; wrapped phone values could move the next section. | Reserved panel, label and value space for both widths. Ten browser cases cover initial, missing, measured, long-format and error states with identical outer boxes and no clipped text. Synthetic values exist only in the test page. | Local runtime adaptation of the approved static design; before/after geometry retained. |
| The first runtime response sent no-cache even for fingerprinted files because the unconditional default overwrote the asset header. | Changed the document default to set-if-absent; a real response now preserves immutable caching for fingerprinted assets and revalidation for the document. | Local Caddy configuration; acceptance includes actual response headers. |
| Source updates do not have a standard immutable delivery path for this small standalone Block container. | Package Block output and hashes into the reviewed server candidate, served by an existing pinned Caddy image. Future updates still require rebuild and signed server delivery. | Local interim decision; shared Block/Machine lifecycle proposal remains open. |

The refreshed owner source replaced Instrument Sans and JetBrains Mono with
Figtree and removed the earlier all-caps treatment. The landing was regenerated
from that source, not restyled by guessing. The copy was preserved except for
the brief's exact substitutions. Superseded screenshots and the first contrast
and smoke-port observations remain in the private build evidence, alongside
the new 1440 px and 390 px checks.

The builder also caught and fixed a conversion-script error that had inserted
the landing script pattern into the admin file list. The regression check now
asserts that the admin allowlist remains strings under `/admin/`; no general
script guard was weakened. A browser font assertion initially compared names
case-sensitively; normalizing the reported names corrected the test, not the
page.

No upstream issue has been filed for the remaining local findings. A shared
report should use this public landing as its reproducer, include the exact
version and repeat check, and omit private paths or estate details. Keep each
finding open until an upstream fix is adopted and the same check passes, or
record why the local choice should remain. Gas has no demonstrated defect in
this trial, so no Gas change is proposed.
