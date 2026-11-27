# Sleeves — Constraint Stacks the Agent Wears

## Purpose

The registered tiers here govern the **work**: `briefs/` the post before it exists,
`debriefs/` the post after, `decisions/` the repo, `playbooks/` the process. This tier
governs the **writer** — the stance, priors and register an agent occupies while it
does any of that.

A sleeve is a fit you put on. It is not you, it comes off, and the body survives it.
That is the whole reason these are separate files: the same agent wears the zero-g
primer to reason about mass budgets, and `ctx-writer-sleeve.json` to write the result
up, and neither fit contaminates the other.

**Why the name:** *constraint stack* already names the whole harness around a model — the
Edinburgh Protocol plus its perimeter, defined in `briefs/2026-07-22-brief-constraint-stack-alignment.md`.
A sleeve is one fit within a stack, and the foldering decision is `decisions/adr-008-sleeves-not-prompts.md`.
Registry rules: `playbooks/registry-playbook.md`.

## Registry

The index is the listing: `sleeves/INDEX.jsonl`, derived from these files by `reg-sync`
and gated by `just check`. `sleeves/index.md` is its rendered export. Do not grow a table
here — a hand-kept second copy of a generated index is the copy nobody checks.

```bash
just reg-sleeves                    # human-readable listing
bun scripts/reg-sync.ts sleeves     # drift check
```

A sleeve's `type`, `domain`, `date` and `status` live in the file itself — frontmatter for
markdown, keys for JSON — and the index row is derived from them. To register a new sleeve,
add the file and run `bun scripts/reg-sync.ts sleeves --fix`; do not hand-write a row.

**Status values:** `active` (in use), `draft` (written, not adopted — an obligation to
finish or discard). A draft that never promotes is a decision waiting to be made, which is
exactly why it is listed rather than hidden.

## Invoking a Sleeve

### Single invocation

Prepend the sleeve to your context when working in its domain:

```
[Read ../zero-g-engineer.md and apply its cognitive stance to this problem]
```

### Combined invocation

Sleeves stack — domain plus register, in that order:

```
[Read ../zero-g-engineer.md for the domain, then
 sleeves/ctx-writer-sleeve.json for the register]
```

## Published sleeves live at the root, not here

A sleeve that is meant to be read online is a **page**, and pages live at the site root
with `layout: default` and a `permalink` — because this directory is excluded from the
build, deny-by-default, and a second copy in here would be the copy that drifts.
`../zero-g-engineer.md` is the worked example: the full constraint stack, published at
`https://pjsvis.github.io/blog-posts/zero-g-engineer/` and linked from the posts that
argue with it.

So the registry lists the *internal* sleeves. A published one leaves the tier — its row
goes, and the pointer back lives in the prose, not in a duplicate file.

## What belongs

| Yes | No |
|-----|-----|
| A persona or expert stance to occupy | A brief for a specific post — that is `briefs/` |
| A writing register or style directive | A process rule — that is `playbooks/` |
| A primer that re-frames a domain's priors | A captured source — that is `docs/` |

## Contents

| Kind | File |
|------|------|
| persona, space-architecture | `zero-g-engineer.md` |
| primer, space-architecture | `zero-g-primer.md` |
| persona, writing-style | `ctx-writer-sleeve.json` |
| directive, draft | `blog-post-dirctive-draft.md`, `blog-post-playbook-draft.md` |
| data asset, unregistered | `conceptual-lexicon.json` — read by `scripts/assimilate-context.sh` |

The two `draft` directives are unadopted drafts of agent instructions from June 2026. They
are listed so the decision stays visible; when they are promoted or dropped, the rows go
with them. `conceptual-lexicon.json` is not a sleeve and is excluded from the registry by
name in `scripts/reg-sync.ts`.
