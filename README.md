# Backbar

Read the [Backbar engineering handbook](https://github.com/backbar-dev/engineering) for the shared workflow. With [Induction](https://github.com/backbar-dev/cli) installed, run `backbar guide site` and `backbar guide engineering`.

The interim public landing page for `backbar.run`, built with
[Block](https://github.com/backbar-dev/block). The owner's
Waveform copy and design are isolated from the unfinished full website,
which remains in `draft-content/` and `draft-site.yaml`.

Read [the landing guide](docs/LANDING.md) for font sources, live evidence,
build commands and temporary delivery. [The build trial](docs/LANDING-TRIAL.md)
records the engineering loop, difficulties and proposed reusable fixes.

| Command | What it does |
|---|---|
| `make serve` | Previews the landing at http://localhost:1313. |
| `make check` | Builds, validates access/leaks and runs landing regressions. CI also scans secrets. |
| `make build` | Writes the static site to `public/`. |
| `make access` | Regenerates settings from `site.yaml`. |
| `python3 scripts/landing-bundle.py /new/destination` | Packages a checked build for a reviewed server candidate. |

The website repository does not deploy this interim bundle automatically.
The server owner reviews and signs each server candidate. Keep noindex until
the owner's public go/no-go decision.

The older `e2e/` harness and `assets/js/backbar.js` belong to the unfinished
Handbook, not the landing adapter. Their source is retained for future work;
use the landing checks described above for this page.

## Local tools

With mise installed, run these commands in the checkout.

```sh
mise install
mise run setup
mise exec -- make check
```

Setup installs PyYAML in the local virtual environment and checks the
tool versions. Run `mise exec -- make doctor` to repeat the checks offline.
If you manage the tools yourself, run `make doctor` to compare your
versions with the project pins. The report goes to `doctor.json`.
