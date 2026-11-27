#!/usr/bin/env bun
/**
 * check-links.ts — sweep the deployed site's links.
 *
 * Why against the live site and not `_site/`: Jekyll resolves `post.url`
 * against `baseurl` at build time, so a template that forgets the filter
 * produces a page that is structurally perfect — right layout, title, date,
 * front-matter — and links nowhere. Every pre-build gate passes. The
 * deployment is the only oracle.
 *
 * The site root is derived from `_config.yml` (url + baseurl), so this cannot
 * drift from the site it checks.
 *
 * Every href is resolved against the page that carries it, which is how a
 * browser reads it: `/posts/x/` is root-relative, `canon/doc.md` is relative
 * to the page, `//host/x` inherits the scheme. Skipping document-relative
 * hrefs is how placeholder links (`here(link-to-primer)`) survive review.
 *
 * Internal links are checked by default. `--external` adds third-party hosts:
 * slower and flakier, because a host that rate-limits produces a red gate that
 * means nothing, and a gate that cries wolf is one you learn to ignore.
 *
 * Usage:
 *   bun scripts/check-links.ts [--external] [--depth N] [--wait ms]
 *
 * Exit: 0 all links resolve, 1 something did not, 2 could not derive the site.
 */

const ROOT = new URL("..", import.meta.url).pathname;

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const value = (name: string, fallback: number) => {
  const i = args.indexOf(name);
  const v = i === -1 ? NaN : Number(args[i + 1]);
  return Number.isFinite(v) ? v : fallback;
};

if (flag("-h") || flag("--help")) {
  console.log("usage: bun scripts/check-links.ts [--external] [--depth N] [--wait ms]");
  process.exit(0);
}

const external = flag("--external");
const depthLimit = value("--depth", 2);
const wait = value("--wait", 30_000);

// ── Site root, derived from the config that defines it ─────────────────────
const config = await Bun.file(`${ROOT}_config.yml`).text().catch(() => null);
if (config === null) {
  console.error("FAIL: cannot read _config.yml");
  process.exit(2);
}
const site = config.match(/^url:\s*"?([^"\n]+?)"?\s*$/m)?.[1];
const base = config.match(/^baseurl:\s*"?([^"\n]+?)"?\s*$/m)?.[1] ?? "";
if (!site) {
  console.error("FAIL: no url: in _config.yml — cannot derive the site root");
  process.exit(2);
}
const HOME = `${site.replace(/\/$/, "")}${base.replace(/\/$/, "")}/`;

// Rendered/binary assets are withdrawn from the check: a 200 on a stylesheet
// proves nothing a browser would notice, and they dominate the count.
const SKIP = /\.(css|js|mjs|png|jpe?g|gif|svg|ico|woff2?|ttf|eot|pdf|xml|json|zip|webp|avif)$/i;
const SCHEME_SKIP = /^(mailto|tel|data|javascript|ftp):/i;

interface Hit {
  found: { url: string; status: number };
}

const seen = new Set<string>();
const pages: string[] = [];
const links = new Map<string, Set<string>>(); // url → pages that carry it

function record(url: string, from: string) {
  const set = links.get(url) ?? new Set<string>();
  set.add(from);
  links.set(url, set);
}

async function get(url: string): Promise<{ status: number; body: string }> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(wait),
      headers: { "user-agent": "blog-posts link check (+https://pjsvis.github.io/blog-posts/)" },
    });
    const type = res.headers.get("content-type") ?? "";
    const body = type.includes("html") ? await res.text() : "";
    return { status: res.status, body };
  } catch {
    return { status: 0, body: "" };
  }
}

/** Every href in a page, resolved to an absolute URL. */
function hrefs(html: string, base: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/href="([^"]*)"/g)) {
    const raw = m[1]!.trim();
    if (!raw || raw.startsWith("#") || SCHEME_SKIP.test(raw)) continue;
    try {
      out.push(new URL(raw, base).href);
    } catch {
      /* unparseable href — reported below as a broken link */
      out.push(raw);
    }
  }
  return out;
}

// ── Crawl the same-origin pages, collecting every link they carry ───────────
console.log(`=== Link check: ${HOME} ===`);
let frontier = [HOME];
for (let depth = 0; depth < depthLimit && frontier.length > 0; depth++) {
  const next: string[] = [];
  for (const page of frontier) {
    if (seen.has(page)) continue;
    seen.add(page);

    const { status, body } = await get(page);
    if (status !== 200) {
      // Reported once, by the check pass below: something already linked here.
      record(page, page);
      continue;
    }
    pages.push(page);

    for (const link of hrefs(body, page)) {
      const internal = link.startsWith(site);
      if (!internal && !external) continue;
      record(link, page);
      if (internal) next.push(link);
    }
  }
  frontier = [...new Set(next)].filter((u) => !seen.has(u));
}

// ── Check every collected link exactly once ────────────────────────────────
const checked = [...links.keys()].filter((u) => !SKIP.test(new URL(u).pathname)).sort();
let failed = 0;

// Bounded concurrency: the point is to be a good citizen of our own host.
const POOL = 6;
for (let i = 0; i < checked.length; i += POOL) {
  const batch = checked.slice(i, i + POOL);
  const results = await Promise.all(
    batch.map(async (url) => ({ url, ...(await get(url)) })),
  );
  for (const r of results) {
    if (r.status === 200) continue;
    failed++;
    const from = [...(links.get(r.url) ?? [])].filter((p) => p !== r.url);
    console.log(`FAIL  ${r.status || "ERR"}  ${r.url}`);
    if (from.length > 0) console.log(`         linked from ${from.slice(0, 3).join(", ")}${from.length > 3 ? `, +${from.length - 3} more` : ""}`);
  }
}

console.log("");
if (failed === 0) {
  console.log(`(${checked.length} links over ${pages.length} pages — all resolve)`);
  process.exit(0);
}
console.log(`${failed} of ${checked.length} links did not resolve (${pages.length} pages crawled)`);
process.exit(1);
