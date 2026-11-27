#!/usr/bin/env sh
# check-links.sh — sweep the deployed site's internal links.
# Run: sh scripts/check-links.sh [--external] [--depth N]
#
# Why against the live site and not the repo: Jekyll resolves `post.url`
# against `baseurl` at build time, so a template that forgets the filter
# produces a page that is structurally perfect and links nowhere. The fault
# exists only after a build. The deployment is the oracle.
#
# The seed URL is derived from `_config.yml` — url + baseurl, written once —
# so this cannot drift from the site it is checking.
#
# Internal links are checked by default. `--external` adds third-party hosts,
# which is slower and flakier: a host that rate-limits produces a red gate
# that means nothing, and a gate that cries wolf is one you learn to ignore.
#
# Exit codes: 0 all links resolve, 1 at least one did not, 2 no site found.

set -u

ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT" || exit 2

EXTERNAL=0
DEPTH=2
while [ $# -gt 0 ]; do
  case "$1" in
    --external) EXTERNAL=1; shift ;;
    --depth) DEPTH=${2:-2}; shift 2 ;;
    --) shift ;;   # `just links -- --external` passes the separator through
    -h|--help) sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

# Derived, never restated: the site URL lives in exactly one place.
# Portable trim: BSD sed has no \?, so strip quotes with tr and trailing
# space with a second pass rather than one clever expression.
SITE=$(sed -n 's/^url:[[:space:]]*//p' _config.yml | head -1 | tr -d '"' | sed 's/[[:space:]]*$//')
BASE=$(sed -n 's/^baseurl:[[:space:]]*//p' _config.yml | head -1 | tr -d '"' | sed 's/[[:space:]]*$//')
if [ -z "$SITE" ]; then
  echo "FAIL: no url: in _config.yml — cannot derive the site root" >&2
  exit 2
fi
ORIGIN="${SITE}${BASE}"     # the site itself, baseurl included
HOME_URL="${ORIGIN}/"        # what gets fetched
# Hrefs in the HTML are root-relative and already carry baseurl, so they join
# to the host. If a template ever forgets the filter, HOST+href is still the
# URL a browser would request — which is precisely the fault worth catching.
HOST="$(printf '%s' "$SITE" | sed 's:/$::')"

TMP=$(mktemp -d) || exit 2
trap 'rm -rf "$TMP"' EXIT
: > "$TMP/seen"
: > "$TMP/links"
: > "$TMP/pages"

echo "=== Link check: $HOME_URL ==="

# ── Crawl the same-origin pages, collecting every link they carry ──────────
depth=0
printf '%s\n' "$HOME_URL" > "$TMP/frontier"
while [ $depth -lt "$DEPTH" ] && [ -s "$TMP/frontier" ]; do
  : > "$TMP/next"
  while IFS= read -r page; do
    [ -n "$page" ] || continue
    grep -qxF "$page" "$TMP/seen" && continue
    printf '%s\n' "$page" >> "$TMP/seen"

    body="$TMP/page.$depth.$(echo "$page" | cksum | cut -d' ' -f1)"
    code=$(curl -s -o "$body" -w '%{http_code}' -L --max-time 20 "$page") || code=000
    if [ "$code" != "200" ]; then
      # Not reported here — the check loop reports every URL once, and this
      # page is already in `links` because something pointed at it.
      continue
    fi
    echo "$page" >> "$TMP/pages"

    # href="..." → one per line; internal (starts with /) or external (http)
    grep -o 'href="[^"]*"' "$body" 2>/dev/null \
      | sed 's/^href="//; s/"$//' \
      | while IFS= read -r href; do
          case "$href" in
            /*) printf '%s\n' "${HOST}${href}" ;;
            http://*|https://*) [ $EXTERNAL -eq 1 ] && printf '%s\n' "$href" ;;
            *) ;;
          esac
        done >> "$TMP/links"

    # Only same-origin HTML is worth crawling for more links.
    grep -o 'href="\(/[^"]*\)"' "$body" 2>/dev/null \
      | sed 's/^href="//; s/"$//' \
      | while IFS= read -r href; do
          printf '%s\n' "${HOST}${href}"
        done >> "$TMP/next"
  done < "$TMP/frontier"

  sort -u "$TMP/next" > "$TMP/frontier"
  depth=$((depth + 1))
done

# ── Check every collected link exactly once ────────────────────────────────
sort -u "$TMP/links" | { grep -v '\.\(css\|js\|png\|jpg\|jpeg\|gif\|svg\|ico\|woff2\?\|pdf\|xml\|json\)$' || true; } > "$TMP/checked"
total=$(wc -l < "$TMP/checked" | tr -d ' ')
failed=0

while IFS= read -r url; do
  [ -n "$url" ] || continue
  code=$(curl -s -o /dev/null -w '%{http_code}' -L --max-time 20 "$url") || code=000
  if [ "$code" != "200" ]; then
    printf 'FAIL  %s  %s\n' "$code" "$url"
    failed=$((failed + 1))
  fi
done < "$TMP/checked"

pages=$(wc -l < "$TMP/pages" | tr -d ' ')
echo ""
if [ "$failed" -eq 0 ]; then
  echo "($total links over $pages pages — all resolve)"
  exit 0
fi
echo "$failed of $total links did not resolve ($pages pages crawled)"
exit 1
