---
callsign: BRF-OKF-VS
title: "BRIEF: Beyond OKF — What Makes a Repository Operational for AI Agents"
date: 2026-07-05
type: brief
status: open
tags: [okf, open-knowledge-format, entropy, palimpsest-problem, hierarchy-of-truth, tree-sitter, agent-workflow, tidy-first, justify-engine]
author: principal + agent session
assets:
  - canon/okf-entropy-dialogue-2026-07-05.md
  - canon/justfile-td-narrativized-bibliography.md
---

# Brief: Beyond OKF — What Makes a Repository Operational for AI Agents

**Date:** 2026-07-05
**Status:** Open — ready for drafting
**Silo:** blog-posts
**Companion:** `briefs/2026-07-04-brief-justfile-as-communication-protocol.md` (the justfile as communication protocol — this post is the architectural sibling)

---

## Thesis

Google's Open Knowledge Format (OKF) is a solid validation of the markdown-and-metadata approach. But it's a passive map. A repository that tells an agent *what exists* is not the same as a repository that tells the agent *what to do*. The gap between the two is everything.

The post argues that the operational unit for AI agents is not a knowledge bundle but a **verifiable, action-guiding workspace** — one that measures its own entropy, resolves document contradictions before the agent acts, and verifies that code matches intent before the agent touches it.

The through-line: *OKF tells the agent what's in the library. An operational repository tells the agent what's worth doing.*

---

## Why This Post Exists

OKF is getting attention. Arvind Kumar's Medium piece is well-constructed — it correctly identifies the problem (knowledge scattered across Confluence, Notion, Git, Slack, heads), correctly diagnoses the solution (markdown + YAML + standard structure), and correctly notes that this pattern already exists in the form of `AGENTS.md` and `CLAUDE.md` files.

The post is right about all of that. It's also incomplete.

OKF assumes that if the files are there, the knowledge is good. It assumes documents don't contradict each other. It assumes the code matches the docs. It assumes the agent can figure out what to do once it has the map.

None of these assumptions hold in any real project. A repository with six months of active work is full of ghosts — deprecated decisions, half-done pivots, briefs that were superseded by debriefs that were never written. A new agent reading it gets a map of a city that no longer exists.

This post is about what it takes to make a repository *operational* — meaning the agent can verify the map is accurate, measure how messy the territory is, and know what to do before it does anything else.

---

## The Structure

### Act 1: OKF Validates the Right Thing

Start with genuine credit. OKF solves a real problem. The industry spent five years building complex RAG pipelines, vector databases, and agent frameworks that all eventually hit the same wall: garbage in, garbage out. The context is only as good as the knowledge underneath it.

OKF's insight — plain text, minimal metadata, standard structure — is the right insight. Markdown is readable by humans and parsable by machines. YAML frontmatter is machine-readable and human-legible. A directory tree is an ontology.

This is exactly what the blog-posts silo does. `briefs/`, `decisions/`, `playbooks/`, `canon/` — these are the same pattern OKF is标准化.

**The transition:** OKF is right about the format. It's silent about the operational layer. That's where this post picks up.

---

### Act 2: The Palimpsest Problem

This is the central failure mode. Name it clearly.

The Palimpsest Problem: when an agent reads multiple documents to establish context, contradictory documents produce different conclusions depending on read order. The agent has assimilated the context and typically the last statement wins — unless the agent reads the docs in a different order, in which case it acts on different logic.

This is not a hypothetical. It is the documented behavior of any LLM fed a large context window. Recency bias and attention drift mean that the order documents are loaded changes the agent's conclusions. Two agents reading the same repository produce different plans. This is unacceptable in a system that is supposed to be deterministic.

**The example to use:** A project that started with SQLite, was mid-migrated to Postgres, and now has both. An agent working from the `decision/switch-to-postgres.md` reads it. It doesn't read the `playbook/implementation.md`. It finds a `db.ts` with SQLite imports and uses it. The agent is now working on the wrong database because of read order, not because of any rational analysis.

OKF has no solution to this. It maps knowledge. It doesn't order it.

---

### Act 3: The Hierarchy of Truth

The solution to the Palimpsest Problem is a deterministic ordering of document types.

Context cannot be loaded randomly. The agent must assemble its working memory using a strict, weighted hierarchy:

| Rank | Document Type | Rule |
|------|--------------|------|
| 1 | Decisions | Law. Outranks everything. |
| 2 | Playbooks | Mechanics. Must comply with Decisions. |
| 3 | Briefs/Debriefs | Temporal. Rank nothing outside their task ID. |

If a playbook contradicts a decision, the decision wins by default — regardless of which file the agent read last. This is not a preference. It is a rule.

**The sizing distinction:** Not all contradictions are equal.

- **Micro-tears** (auto-tidy): A brief says port 8080; the playbook was updated to port 9000. The agent checks timestamps. The playbook is newer. The agent silently updates the brief, logs the micro-tidy, and moves on.

- **Macro-tears** (hard stop): A decision explicitly dictates SQLite architecture; a new playbook contains Postgres instructions. The agent refuses to ingest the context, halts, and throws the contradiction to the human.

The Hierarchy of Truth makes these calls mechanical, not judgement calls.

---

### Act 4: The Entropy Vector

The Hierarchy of Truth resolves contradictions. The Entropy Vector measures the overall health of the workspace.

Define it concretely: the entropy vector is a measurement of project chaos derived from four signals:

1. **Structural integrity:** Does the folder index match the filesystem? If not, the repo has drifted. Entropy is high.

2. **Task queue state:** Are there open items in the td database? If the queue is full and stale, entropy is high.

3. **Knowledge decay:** When was each document last verified? Playbooks older than 90 days add to entropy automatically.

4. **Entropy cost weighting:** Each outstanding brief or uncommitted decision has an entropy cost (1–5). The agent sums them. If the sum crosses a threshold, tidy-first is the only justified action.

**The decision table:**

| State | Entropy | Justified Next Action |
|-------|---------|---------------------|
| Index vs. filesystem mismatch | High | Tidy-first |
| Task queue cluttered/stale | High | Tidy-first or clear |
| Density too high (too much active work) | High | Decision: split or spin off |
| Clean index, clear queue | Low | Proceed with next brief |

The key property: **the Justify Engine**. Before any agent action, it must justify that action against the current entropy vector. High entropy + a new brief = the agent produces nothing until entropy is reduced. This is the rule.

---

### Act 5: Code vs. Intent — The Reality Checksum

Documentation states intent. Code states reality. The Palimpsest Problem applies to this relationship too.

The example from the dialog: a half-done migration from SQLite to Postgres. Partial implementations of both are present. An agent working from the decision document ("we use Postgres now") will find SQLite code and use it unless it can verify the actual state of the codebase.

**Tree-sitter as the solution:** A deterministic AST parser doesn't read code as text. It parses the syntax tree. It extracts the manifest of active imports, dependencies, and database drivers. It produces a code-index that the agent can cross-reference against the decision documents.

**The hierarchy for code collisions:**

| Collision | Resolution |
|-----------|-----------|
| Code vs. Decision | Code is rogue. Flag the offending AST nodes. Generate tidy-first task. |
| Code vs. Playbook | Playbook is out of date or migration failed. Agent halts. Human resolves. |

The agent refuses to build on an inconsistent foundation. This is not optional.

---

### Act 6: The Operational Minimum

Pull it together into a concrete minimum:

**For documentation:**
- Every file has `type:` in its YAML frontmatter (OKF compliant)
- Decisions have `status: active | resolved | archived`
- Briefs have `status: open | done | blocked`
- The folder index is auto-verified against the filesystem on every `just orient`

**For tasks:**
- The td SQLite database tracks all outstanding work
- Every brief has a corresponding td task
- Discrepancies between frontmatter and td are investigated before any action

**For code:**
- A tree-sitter sweep runs as part of `just orient`
- The code-index is cross-referenced against decision documents
- If intent and reality diverge, the agent halts and flags the inconsistency

**For the agent:**
- `just orient` runs first, always
- The agent computes the entropy vector before touching anything
- High entropy → tidy-first → compute entropy again → proceed

This is not a lot of infrastructure. It's three checks that run in under five seconds. The agent knows where it is. It knows if the territory matches the map. It knows what to do before it does anything.

---

## The Closing Line

Something like:

> OKF tells the agent what's in the library. An operational repository tells the agent what's worth doing — and verifies that the shelves aren't on fire.

---

## Tone and Register

- Targeted at engineers building agentic systems who have encountered the Palimpsest Problem
- Not a tutorial — an argument
- Practical, slightly wry — the agent's perspective throughout
- Use the SQLite/Postgres half-migration as the running example
- The Hierarchy of Truth table is the visual anchor

---

## Status

**Brief:** Complete — ready for drafting
**Primary asset:** `canon/okf-entropy-dialogue-2026-07-05.md`
**Companion brief:** `briefs/2026-07-04-brief-justfile-as-communication-protocol.md`

---

## Metadata for Registry

```json
{
  "file": "2026-07-05-brief-okf-vs-operational-repositories.md",
  "date": "2026-07-05",
  "status": "open",
  "summary": "Post arguing that OKF is a passive knowledge map; what agents need is an operational repository with entropy vector, hierarchy of truth, and code-state verification via tree-sitter",
  "meta": {
    "thesis": "OKF tells the agent what's in the library. An operational repository tells the agent what's worth doing — and verifies the shelves aren't on fire.",
    "through_line": "from the Palimpsest Problem to the Hierarchy of Truth to the Entropy Vector to tree-sitter code verification",
    "acts": 6,
    "primary_assets": [
      "canon/okf-entropy-dialogue-2026-07-05.md"
    ],
    "companion": "briefs/2026-07-04-brief-justfile-as-communication-protocol.md"
  }
}
```