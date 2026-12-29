# Vendored files

Every third-party file the site serves or builds with is copied into this
repository, so the site never loads anything from another server and every
build uses the same files. Renovate cannot update these; update each by hand
as described below, then run `make check`.

| What | Version | Where | Source | Licence |
|---|---|---|---|---|
| Hextra (theme) | v0.13.0 | `themes/hextra/` | https://github.com/imfing/hextra/releases/tag/v0.13.0 (source tarball SHA-256 `b1ea7893a46f70b922d5c6a5c4daf164d6d1a7d0be162ea8de7e3fc996d91446`) | MIT, `themes/hextra/LICENSE` |
| FlexSearch (search) | 0.8.143 | `assets/js/flexsearch.bundle.min.js` | npm `flexsearch@0.8.143`, `dist/flexsearch.bundle.min.js` (SHA-256 `433e941a8a573ebb9931fc16fc75266ab6b93f569ac2fb4f3dc66882e0416f4c`) | Apache-2.0, `assets/js/flexsearch.LICENSE` |
| Decap CMS (content editor) | 3.14.1 | `static/admin/decap-cms.js` | npm `decap-cms@3.14.1`, `dist/decap-cms.js` (SHA-256 `cb3946aa8a5f6750aec9b537719123715c4e1cabe45dc6d50a47c2ce24f01f77`) | MIT, `static/admin/decap-cms.LICENSE`; bundled packages in `static/admin/decap-cms.js.LICENSE.txt` |

The editor's helper scripts in `static/admin/` (`hextra-shortcodes.js`,
`preview.js`, `preview-template.js`, `preview.css`, `admin.css`) were written
for the department's handbook site and are not third-party code.

## Tools that CI downloads

`scripts/install-tools.sh` downloads these and checks each against the
checksum recorded in the script.

| Tool | Version | Pinned in |
|---|---|---|
| Hugo | the version in `.hugo-version` | `.hugo-version` and `scripts/install-tools.sh` |
| gitleaks | 8.30.1 | `scripts/install-tools.sh` |

This site builds its pages with the Hugo version in `.hugo-version`.
The demo server serves a copy of the finished pages. Updating Hugo here
leaves that copy in place. If you build a copy on a server with
[hugo-orchestrate](https://github.com/uppertoe/hugo-orchestrate), check that
its `deploy/hugo-manifest.txt` includes this version before updating.

## Updating a file

- **Hextra:** download the release's source tarball, replace
  `themes/hextra/` with its `assets`, `data`, `i18n`, `layouts`, `static`,
  `hugo.toml`, `theme.toml`, `go.mod` and `LICENSE`, then compare each file
  under `layouts/` with the theme's new copy of it. Then run
  `testdata/run-cases.sh`. If `ok-protected-with-emergency` fails, the new
  theme loads a root file missing from `SHARED_FILES` in `scripts/site.py`;
  add its exact address there and send the server owner the new site block
  from `make snippet`.
- **FlexSearch or Decap:** download the package from the npm registry,
  check its integrity hash against the registry's, copy the file named
  above, and record the new version and SHA-256 here. For Decap, copy
  `dist/decap-cms.js.LICENSE.txt` too.
- Update `.hugo-version`, the Hugo pin in `mise.toml` and the checksum for the
  standard Linux amd64 archive in `scripts/install-tools.sh` together. Run
  `make check` and compare the pages with the previous build.

## Brand packs

`_vendor/github.com/backbar-dev/label/` is the vps-site-brands
repository at the version in `go.mod`, copied by `make brands`. It holds
the kit's brand packs, the status colours and the self-hosted fonts, which
that repository's own VENDOR.md lists. When `site.yaml` names an
organisation's own pack, `_vendor/` also holds that pack's module, at the
version in `go.mod`. Never edit either here: change the pack's repository,
tag a release, and let Renovate update `go.mod`, then run `make brands`.

## Waveform landing assets

The refreshed owner-approved design uses three self-hosted variable faces:
Figtree for headings, wordmark and tabular figures; Atkinson Hyperlegible Next
for body text; Source Sans 3 for the sailing-club frame. Their files and OFL
licences are copied unchanged from Label main commit
`e5687fc00b7a02f9a2ec5df58725333ef58aed71` (v0.4.0).

The supplied Waveform icon is copied unchanged from Label PR #11 commit
`09abc7fbfa048ebd0403dd6bd72ca98d06730b27`; this uses artwork, not the
unmerged pack contract. The 180 px Apple icon is rendered from that SVG.
The social image is the owner's refreshed 10 December 2026 supplied artwork.
No font or image is downloaded by the build or browser.

| File | SHA-256 |
|---|---|
| `assets/fonts/waveform/AtkinsonHyperlegibleNext-Variable.woff2` | `18b2a1a39a2fa298b0ba5390aca68462669826c90925656f1c1f6796e0e1bbaf` |
| `assets/fonts/waveform/Figtree-Variable.woff2` | `4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd` |
| `assets/fonts/waveform/SourceSans3-Variable.woff2` | `19143dca075972bc84e3fd9eab7416dd40cc565dccb2435a044bdfabe060c7d5` |
| `assets/images/waveform/icon.svg` | `1b9bb784e2650ceadd165d8b647b6d9fae8266a70604831d4fbd5c7788630227` |
| `content/social.png` | `470fd4231061b4ad76da785f159f2bd186917ff294579a9620c0efc8778b2204` |
| `static/apple-touch-icon.png` | `7b6b9cc174aa3db6431f19141ff0c8546f20e7f5637235795b00c4a594f61c17` |
| `static/fonts/waveform/OFL-atkinson-hyperlegible-next.txt` | `474a034e99845062f661855caaa505880d0e9009deddc2727a92795eab374955` |
| `static/fonts/waveform/OFL-figtree.txt` | `ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d` |
| `static/fonts/waveform/OFL-source-sans-3.txt` | `18aabf190848725e2576eefb5c29ba06aac1029d02132252a7f312eac2e50cf3` |

## South Bay

The demonstration uses the [club’s racing illustration and signal flags](https://github.com/backbar-dev/southbay-site/tree/2035e6d9088222d3c5bcf5491a4bae8667817151).
The 1320 px WebP is copied unchanged from the public club export and the flags
are inline in the landing partial. Both sites share the MIT licence and
copyright holder. No request to the club is needed to draw the page.

`assets/images/waveform/under-sail.webp` has SHA-256
`ac74b2b95484bd1229d591df994bcde7d1628f1666dd71e886042bbf2254fd57`.
