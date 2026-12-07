#!/usr/bin/env bash
# run.sh: the local end-to-end test of demo milestone 1. It builds the
# collector, Monitor's image and this site, starts them behind Caddy at
# https://backbar.example.invalid:18443 and https://monitor.example.invalid:18443
# (resolved to this computer, with Caddy's internal certificates), waits for the first snapshot, and checks the
# stack from outside. Nothing is deployed anywhere.
#
#   e2e/run.sh up       build and start the stack, and check it
#   e2e/run.sh check    check a running stack
#   e2e/run.sh down     stop the stack and remove its volumes
#
# The sibling repositories are expected beside this one:
# ../backbar-monitor-collector and ../backbar-monitor (override with
# COLLECTOR_REPO and MONITOR_REPO). CIS_RESULTS may name a full results.xml
# from a `make cis-scan` report, which replaces the fixture scan. HUGO names
# the Hugo binary (the version in .hugo-version).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/.." && pwd)"
COLLECTOR_REPO=${COLLECTOR_REPO:-$root/../backbar-monitor-collector}
MONITOR_REPO=${MONITOR_REPO:-$root/../backbar-monitor}
HUGO=${HUGO:-hugo}
work="$here/.work"
export COMPOSE_FILE="$here/compose.yml"
export UBUNTU_DIGEST=168a88cc61bdd95c8f871e3903d4e0a525e340c2b28a70dadd6d1503ecc7c391
export COLLECTOR_BIN="$work/monitor-collector"
export EVIDENCE_DIR="$work/evidence"
export SITE_DIR="$work/site"
site=https://backbar.example.invalid:18443
mon=https://monitor.example.invalid:18443
export HUGO_PARAMS_BACKBAR_MONITORORIGIN=$mon

build() {
  mkdir -p "$work"
  case "$(docker info --format '{{.Architecture}}')" in aarch64|arm64) goarch=arm64 ;; *) goarch=amd64 ;; esac
  (cd "$COLLECTOR_REPO" && GOOS=linux GOARCH=$goarch CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o "$COLLECTOR_BIN" ./cmd/monitor-collector)
  # A fresh copy of the collector's fixture evidence each time.
  [[ -d "$EVIDENCE_DIR" ]] && find "$EVIDENCE_DIR" -mindepth 1 -delete
  mkdir -p "$EVIDENCE_DIR"
  cp -Rp "$COLLECTOR_REPO/testdata/evidence/." "$EVIDENCE_DIR/"
  if [[ -n "${CIS_RESULTS:-}" ]]; then cp "$CIS_RESULTS" "$EVIDENCE_DIR/cis-scan/results.xml"; fi
  docker build -q -t backbar-monitor:e2e "$MONITOR_REPO" >/dev/null
  (cd "$root" && "$HUGO" --quiet --environment production --destination "$SITE_DIR" --cleanDestinationDir)
}

fail() { echo "e2e: $*" >&2; exit 1; }
# Both names resolve to this computer, and Caddy's internal CA is not trusted.
CURL=(curl -sk --resolve backbar.example.invalid:18443:127.0.0.1 --resolve monitor.example.invalid:18443:127.0.0.1)
code() { "${CURL[@]}" -o /dev/null -w '%{http_code}' "$@"; }
get() { "${CURL[@]}" "$@"; }
acao() { "${CURL[@]}" -o /dev/null -D - -H "Origin: $1" "$2" | tr -d '\r' | sed -n 's/^[Aa]ccess-[Cc]ontrol-[Aa]llow-[Oo]rigin: //p'; }

check() {
  # The first snapshot needs one collector run.
  for _ in $(seq 1 30); do
    state=$(get "$mon/api/monitor/v1/summary" | python3 -c 'import json,sys; print(json.load(sys.stdin)["snapshot"]["freshness"]["state"])' 2>/dev/null || true)
    [[ $state == fresh ]] && break
    sleep 2
  done
  [[ $state == fresh ]] || fail "Monitor never reported a fresh snapshot (last state: ${state:-none})"
  echo "ok   Monitor reports a fresh snapshot"
  for p in / /start/infrastructure/ /start/organisation/ /start/creator/ /explore/demo/ /explore/performance/ /explore/assurance/ /operate/ /reference/; do
    [[ $(code "$site$p") == 200 ]] || fail "$site$p did not answer 200"
  done
  for p in /monitor/ /monitor/resources/ /monitor/services/ /monitor/assurance/ /monitor/deployments/ /monitor/method/ \
           /api/monitor/v1/summary /api/monitor/v1/history /api/monitor/v1/services /api/monitor/v1/deployments /api/monitor/v1/assurance; do
    [[ $(code "$mon$p") == 200 ]] || fail "$mon$p did not answer 200"
  done
  echo "ok   every page of the site and of Monitor answers 200 through Caddy"
  [[ $(code -X POST "$mon/api/monitor/v1/summary") -ge 400 ]] || fail "the API accepted a POST"
  [[ $(code "$mon/api/monitor/v1/assurance/../../../etc/passwd") != 200 ]] || fail "a traversal answered 200"
  echo "ok   the API refuses writes and traversal"
  [[ $(acao "$site" "$mon/api/monitor/v1/summary") == "$site" ]] || fail "the site's origin was not allowed to read the API"
  for other in https://evil.example.invalid:18443 https://backbar.example.invalid http://backbar.example.invalid:18443 null; do
    [[ -z $(acao "$other" "$mon/api/monitor/v1/summary") ]] || fail "$other was allowed to read the API"
  done
  [[ -z $(acao "$site" "$mon/monitor/") ]] || fail "a page sent a CORS header"
  echo "ok   only the site's origin may read the API from a browser"
  # Nothing host-identifying in any public answer.
  for p in /api/monitor/v1/summary /api/monitor/v1/services /api/monitor/v1/deployments /api/monitor/v1/assurance /monitor/ /monitor/services/; do
    body=$(get "$mon$p")
    if grep -Eq '\b[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\b|/var/lib|/home/|lima-|vm-fixture' <<<"$body"; then fail "$p holds a host identifier"; fi
  done
  echo "ok   no address, host path or host name in any public answer"
  run=$(get "$mon/api/monitor/v1/assurance" | python3 -c 'import json,sys; s=[x for x in json.load(sys.stdin)["data"]["suites"] if x["suite"]=="cis-host"][0]; print(s["last_success"]["run_id"])')
  [[ $(code "$mon/api/monitor/v1/assurance/cis-host/$run") == 200 && $(code "$mon/monitor/assurance/cis-host/$run/") == 200 ]] || fail "the CIS run $run is not served"
  echo "ok   the CIS run $run is served as JSON and as a page"
}

case "${1:-up}" in
  up)
    build
    docker compose up -d --force-recreate >/dev/null
    check
    echo "The stack is at $site and $mon. Stop it with e2e/run.sh down."
    ;;
  check) check ;;
  down) docker compose down -v >/dev/null; echo "stopped" ;;
  *) echo "usage: e2e/run.sh up|check|down" >&2; exit 2 ;;
esac
