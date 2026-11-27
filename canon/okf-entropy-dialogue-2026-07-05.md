---
title: "OKF vs. Operational Repositories — A Gemini Dialog"
date: 2026-07-05
type: research-dialogue
tags: [okf, open-knowledge-format, entropy, palimpsest-problem, tree-sitter, hierarchy-of-truth, tidy-first, agent-workflow]
status: active
---

# OKF vs. Operational Repositories — A Gemini Dialog

**Participants:** Principal (user) + Gemini 3.1 Pro
**Date:** 2026-07-05
**Purpose:** Evaluating Google's Open Knowledge Format (OKF) against the blog-posts silo operational model; defining the Palimpsest Problem, Hierarchy of Truth, Entropy Vector, and tree-sitter integration.

---

## Session Summary

The dialog evaluated Google's Open Knowledge Format (OKF) against the existing blog-posts repository model. Key conclusions:

- OKF validates the markdown+YAML frontmatter approach but is **static** — it maps knowledge without verifying state or integrity
- The blog-posts silo is **operational** — it uses folder/file indexing as a checksum, a td task database, and the `just orient` command to verify integrity and drive action
- The dialog defined the **Palimpsest Problem** (recency bias in document assimilation), the **Hierarchy of Truth** (decisions > playbooks > briefs/debriefs), the **Entropy Vector** (measuring project chaos), and **tree-sitter integration** for code state verification
- The minimum OKF compliance is adding `type:` to existing YAML frontmatter (brief/debrief/decision/playbook)

---

## Q1: OKF Evaluation

**User:** OKF seems like a good format — minimalist with only a type tag required. However it neglects the Shannon checksum stuff we discussed. Our way was to index each folder and use the index and file list as a checksum.

**Gemini:** OKF is making a start at inverting the "agent as Pal" syndrome that the industry is suffering from. But there needs to be more:

- The repo needs to be recognized as the primary unit of work
- A quality measure for the repo is needed
- For us that is: briefs, debriefs, decisions, playbooks, and the td task database
- Each folder is indexed and the index can be auto-checked against the filesystem
- All work is managed via the task database
- A clean repo will have a consistent file/index system and nothing outstanding in the td task database

**Key insight:** OKF is a passive map. The blog-posts repository is an **active, operational engine**. OKF tells an agent what exists. The blog-posts model tells an agent what to do.

---

## Q2: The Entropy Vector

**User:** We can define a vector measuring the current degree and direction of entropy of the project.

**Gemini:** The entropy vector directly feeds the Justify Engine:

| State | Entropy | Justified Next Action |
|-------|---------|---------------------|
| Repo is a mess | High | Tidy-first |
| Repo is tidy but too much going on | High density | Decision to split/spin off |
| Repo is clean and task queue is clear | Low | Proceed with next brief |

**Key insight:** Before an agent writes a line of code or drafts a new brief, it must justify its action against the current state of the repo. The entropy vector determines whether "tidy-first" is the only valid move.

---

## Q3: Just Orient and the Agent's Entry Point

**User:** When an agent enters the repo it has a couple of additional assets to consider.

**Gemini:** The **conceptual-lexicon** covers terminology too small for the playbooks. The **justfile** provides the agent and human with a set of verbs they can invoke to do stuff (e.g., `just help`, `just about`, `just orient`).

The `just orient` verb is the one the agent uses when it enters the repo. After running this action it knows where it is and can form a view as to the appropriate next step.

---

## Q4: OKF Frontmatter Enhancements

**User:** Minimum implementation is type=brief/debrief/decision/playbook. Easy. Any other suggestions?

**Gemini:** Frontmatter enhancements that feed the entropy calculations and Justify Engine:

### 1. State/Actionability (`status:`)
```
status: active | blocked | resolved | archived
```
The agent can instantly filter out the graveyard during `just orient`. Active briefs map directly to open td tasks. Resolved decisions are context. Active decisions are constraints.

### 2. Horizontal Linkage (`depends_on:` / `blocks:`)
```
depends_on: [decision/switch-to-postgres, playbook/migration]
```
Gives the agent a topological map. When evaluating a brief, it immediately knows which decisions constrain it and which playbooks govern its execution.

### 3. Entropy Weighting (`entropy_cost:`)
```
entropy_cost: 1  # low drag
entropy_cost: 5  # high drag
```
The agent sums these during the initial checksum/index scan. If the aggregate crosses a threshold, the Justify Engine mathematically demands tidy-first.

### 4. Knowledge Decay (`last_verified:`)
```
last_verified: 2026-06-15
```
Playbooks older than 90 days inherently add to the entropy vector. The agent flags these during `just orient`.

---

## Q5: Discrepancy Handling

**User:** Any discrepancies should be investigated. It's a prerequisite to tidy-first. In order to tidy you must know where stuff is and why it's there.

**Gemini:** The **Investigation Heuristic** for structural tears:

1. **Detect:** Agent runs `just orient`. Reads `status: active` in `playbook/migration.md` but td database shows the associated task as resolved. Entropy vector spikes.

2. **Trace:** Agent leverages the local repository index to trace relationships. Walks the dependency graph. Looks for the missing link — did a recent commit close the task but fail to update the markdown frontmatter?

3. **Interrogate:** Agent does not silently overwrite data. It flags the structural tear explicitly: "Task #114 is resolved, but `playbook/migration.md` remains active. Is the playbook outdated, or was the task closed prematurely?"

**Key insight:** Investigation is not a detour — it is the mandatory diagnostic phase of tidy-first.

---

## Q6: The Palimpsest Problem

**User:** A common issue is the Palimpsest Problem — where the agent reads multiple pieces of documentation to establish context but some documents are contradictory in small ways. The agent has assimilated the context and typically the last statement wins, unless the agent reads the docs in a different order.

**Gemini:** The Palimpsest Problem describes context collapse from recency bias. Language models are victims of attention drift:

- Agent reads 2025 brief then 2026 playbook → 2026 logic overwrites 2025
- Reverse the read order → agent acts on outdated 2025 logic
- Result is non-deterministic, silent, and leads to debugging nightmares

**This is exactly why vanilla OKF is naive.** Google's spec assumes all knowledge in the repository is universally true at all times. A repository is a living thing full of ghosts, deprecated ideas, and half-finished pivots.

**Solution: The Hierarchy of Truth**

Context cannot be loaded randomly. The agent must assemble working memory using a strict, weighted hierarchy:

| Rank | Type | Rule |
|------|------|------|
| 1 | Decisions | Law. Outranks everything. |
| 2 | Playbooks | Mechanics. Must comply with Decisions. |
| 3 | Briefs/Debriefs | Temporal. Rank nothing outside their task ID. |

If a playbook contradicts a decision, the decision wins by default — regardless of which file the agent read last.

**Sizing the Discrepancy:**

| Tear Size | Example | Agent Response |
|-----------|---------|---------------|
| Micro (auto-tidy) | Brief says port 8080, playbook updated to 9000 | Agent updates brief, logs micro-tidy in debrief |
| Macro (hard stop) | Decision says SQLite, new playbook says Postgres | Agent refuses to ingest, halts, throws to human |

**The Index as Topological Sort:** Because folders are indexed and checksummed, the agent doesn't read files in alphabetical order — it reads them topologically. It reads the decision that blocks the playbook, then the playbook that governs the brief. By forcing a mathematically linear read order, the "last statement wins" lottery is eliminated.

---

## Q7: Code State Verification with Tree-Sitter

**User:** How do we incorporate code assets? We typically relied on tests, but agent-generated tests can be deceptive. A typical example would be a half-done pivot, where SQLite was originally specified and then upgraded to Postgres. Partial implementations of both are present and the agent works on one or the other depending on available context. Keeping to vertical slices is good but won't catch a multi-database setup. Code analysis via tree-sitter or commercial code indexing packages is a good idea.

**Gemini:** Relying on agent-generated tests or probabilistic RAG to understand code state is what causes the Palimpsest Problem. Documentation states intent. Code states reality. The only way to reconcile them is deterministically.

**Tree-sitter Integration:**

### 1. The Reality Checksum
Just as folder/file lists generate an index checksum for documentation, tree-sitter generates an AST-based index of the code:

```
mechanism: A script (hooked into just orient) runs a fast tree-sitter sweep
output: code-index.json or dumped into td SQLite database
content: manifest of active imports, dependencies, database drivers
```

**Collision detection:** If `decision/switch-to-postgres.md` says `status: active` but the tree-sitter index reveals 40% of active modules are still importing `sqlite3`, the agent instantly detects a half-done pivot.

### 2. The Deterministic Blast Radius
When modifying a core utility, the agent queries the call graph — not grep or vector embeddings. It knows with mathematical certainty which vertical slices invoke that utility.

If the call graph shows the utility is entangled across domains it shouldn't be, entropy increases, and the Justify Engine dictates tidy-first before proceeding.

### 3. Tying to the Hierarchy of Truth

| Collision | Resolution |
|-----------|-----------|
| Code vs. Playbook | Playbook out of date or migration failed — agent halts, asks |
| Code vs. Decision | Code is rogue — agent flags offending AST nodes, generates tidy-first task |

**Implementation:** A simple Python or Rust script using tree-sitter bindings traverses the repo in milliseconds, extracts symbols, and builds a local map. When the agent runs `just orient`, it ingests the OKF metadata map and the tree-sitter structural map, cross-references intent versus reality.

If reality doesn't match intent, project entropy is too high to safely write new code. The agent refuses to build and hands you a mop.

---

## Key Concepts Defined

### Palimpsest Problem
The failure mode where an agent reading the same documents in different orders produces different conclusions due to recency bias. "Last statement wins" unless the read order is controlled.

### Hierarchy of Truth
A deterministic weighting for document types that resolves contradictions before the agent acts:
1. Decisions (law)
2. Playbooks (mechanics)
3. Briefs/Debriefs (temporal, rank nothing)

### Entropy Vector
A measure of project chaos derived from:
- Structural integrity (index vs. filesystem)
- Task queue state (open td items)
- Knowledge decay (last_verified on documents)
- Entropy_cost weighting (per-document drag)

### Justify Engine
The rule that before any agent action, it must justify that action against the current entropy vector:
- High entropy → tidy-first
- High density → split decision
- Low entropy → proceed with next brief

### Investigation Heuristic
The mandatory diagnostic phase when discrepancies are detected:
1. Detect (collision between frontmatter and td)
2. Trace (walk the dependency graph)
3. Interrogate (flag the tear explicitly, don't auto-overwrite)

---

## OKF Compliance: Minimum Implementation

The user confirmed: minimum OKF compliance = adding `type:` to YAML frontmatter.

Existing blog-posts frontmatter already has `type: brief`, `type: debrief`, etc. No structural changes required.

Optional enhancements (if they feed the Justify Engine):
- `status: active | blocked | resolved | archived`
- `depends_on: [...]`
- `entropy_cost: 1-5`
- `last_verified: YYYY-MM-DD`

---

*Transcribed from Gemini 3.1 Pro session 2026-07-05. Next session should reference this when drafting the justfile-as-communication-protocol post — the OKF discussion extends the "what makes a good agent-readable repo" question.*
