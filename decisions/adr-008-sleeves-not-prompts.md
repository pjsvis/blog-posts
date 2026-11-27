---
type: ADR
callsign: ADR-ADR-008
---

# adr-008: The agent tier is named for the fit, not the transport — `sleeves/`, not `prompts/`

**Date:** 2026-11-27
**Status:** Accepted

## Context

The four registered tiers here govern the **work**: `briefs/` the post before it exists, `debriefs/` after, `decisions/` the repo, `playbooks/` the process. A fifth folder governed the **writer** — stance, priors, register — and was called `prompts/`.

The question surfaced when that tier was gated. Its index had existed since 2026-05-26 with no gate spanning it (`scripts/reg-sync.ts` never read it), so the naming question had never had to be answered. Add a gate and the tier has to say what it is.

Two problems with the old name, one of them decisive:

- **It is a transport noun.** *Prompt* names the cartridge, not the contract. These bytes are the same whether they arrive as a system prompt, a skill file, or a `cat` — the transport is the least stable part of the thing (model, harness, format all change; the constraint is what travels). A designation that lies about its referent is the defect clause 4 names, transposed: naming a contract after its cartridge.
- **It imports the vendor's frame.** *Prompt* is benchmaxxing vocabulary — a prompt is good if it provokes the output you wanted from *this* model, which is a property the eval game can fake. The house property is that a constraint **holds**, which is muppet-exclusion, which cannot be gamed.

## Decision

Rename `prompts/` to `sleeves/`, and the tier's callsign prefix from `PRM-` to `SLV-`.

A sleeve is a fit you put on: not you, it comes off, and the body survives it. That is the differentia the tier needed — it governs *who is working*, not the work.

## Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Keep `prompts/` | Transport noun; ages with the model, and carries the benchmaxxing frame |
| `constraint-stacks/` | The **genus**, not the differentia. Every artefact in the silo is a constraint stack — briefs constrain the post, playbooks the process. Worse, the term is already spoken for: `briefs/2026-07-22-brief-constraint-stack-alignment.md` uses *constraint stack* for the whole harness around a model, the Edinburgh Protocol plus its perimeter. A two-file folder named after the entire apparatus has no boundary |
| `appendices/` | The drafts' own word (`Appendix Delta — The Crumb Filter`), but an appendix is a sibling to a document, not a fit worn by a reader. It also fixes the tier to one parent |
| `personas/` | Excludes the primer and the JSON style directive; names one kind among the tier's three |

## Consequences

**What became easier:**
- The name survives the receiver changing — the test applied was *does this word still describe the same thing when the model is replaced?*
- The tier's boundary is legible from the folder list: four tiers govern the work, one governs the writer.

**What became harder:**
- Historical `briefs/`, `debriefs/` and `canon/` files point at `prompts/…` and no longer resolve. Deliberate: those are records of what was true when written, and `git log --follow` holds the rename. Rewriting them would make the record say something it never said.
- The `PRM-` callsigns became `SLV-`. Cheap now because nothing external cited them; not cheap later.

**Constraints this imposes:**
- The tier carries two statuses, not one — `active` and `draft` — because a written-but-unadopted directive is a real state and defaulting it to `active` would report a draft as deployed. `deriveStatus` honours a doc's own `status:` claim for this reason.
- `conceptual-lexicon.json` is excluded by name in `scripts/reg-sync.ts`: it is a data asset read by `scripts/assimilate-context.sh`, not a sleeve.

**Test that would overturn it:** if the tier starts holding things that are not fits — data, drafts of the *work*, briefs in disguise — the name is wrong again, and the fix is to move the contents rather than rename the folder.

## Related

- `sleeves/README.md` — the tier's rules, invocation patterns, contents
- `playbooks/registry-playbook.md` — the registry boundary this decision applies (a registry is a record of obligations)
- `briefs/2026-07-22-brief-constraint-stack-alignment.md` — where *constraint stack* is defined, for the whole harness
