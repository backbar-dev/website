# Backbar

This site is built from
[vps-static-site-template](https://github.com/uppertoe/vps-static-site-template)
and served by the organisation's server. `site.yaml` records its address and
who may read each part of it.

## Editing

Open this repository with your assistant, which follows `AGENTS.md`, and
run `make check` before every commit. The site has no in-browser editor.

## The homepage's live strip and the end-to-end test

The homepage reads Monitor's public API from Monitor's own address
(`params.backbar.monitorOrigin` in `hugo.toml`) with `assets/js/backbar.js`,
and works without it. Monitor allows this site's origin alone to read it.
On a server, this site's Content Security Policy must name Monitor's origin
in `connect-src`. `e2e/run.sh up` builds the collector, Monitor and this
site, runs them behind Caddy at `https://backbar.example.invalid:18443` and
`https://monitor.example.invalid:18443` (both mapped to this computer), and
checks them, including that no other origin may read the API;
`SCHEME=dark python3 e2e/screenshots.py` (or `light`) takes the
screenshots. `STRINGS.md` lists the
site's wording, which awaits the owner's approval.

## Everyday commands

| Command | What it does |
|---|---|
| `make serve` | Shows the site at http://localhost:1313 and rebuilds it as you edit. |
| `make check` | Runs everything CI runs. |
| `make access` | Rewrites the settings that follow from `site.yaml`. |
| `make snippet` | Prints what the server owner adds to the server. |

## Changing who may read a section

Change `site.yaml`, run `make access` and `make check`, then send the output
of `make snippet` to the server owner. `docs/DEPLOYING.md` explains why a
section that has become protected should hold nothing confidential until
the server owner has applied the change. AGENTS.md explains when a section
should be emergency, open to break-glass cards.
