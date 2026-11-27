# docs — Inbound Captures

External material that arrived in the silo: articles, papers, thread dumps, model
transcripts. These are the *sources*, never the silo's own writing. The output that
cites them lives in `_drafts/` or `_posts/`; the plan for it lives in `briefs/`.

## Not a registry — deliberately

The four registered folders hold documents with a **status**, which is what a registry
tracks: `open`/`in_progress`/`done` for briefs, `Proposed`/`Accepted`/`Superseded` for
decisions, `canonical`/`project` for playbooks (`scripts/reg-sync.ts:42-46`). A gate
reads each one.

A capture has no status. It has arrived, and nothing is owed to it. Adding a status
column whose every value is the same would be a question nobody asked.

The listing is `ls`. Do not build a table of these files here or anywhere else — two
copies of one fact, neither checked, is how a registry starts lying.

## What belongs

| Yes | No |
|-----|-----|
| A fetched article, paper, share link, or PDF | Our own analysis of it — that is a brief |
| A model transcript worth keeping | A draft post — that is `_drafts/` |
| A thread dump or issue export | Anything that will be edited in place |

## Naming

`YYYY-MM-DD-topic.md` — the **capture** date, not the publication date. The publication
date belongs in the `**Date:**` header, where it gets cited.

Captures retain their captured header unchanged: `**Title:**`, `**Author:**`,
`**Date:**`, `**Source:**`, then a `# Page Structure Map` where one was produced.
The header is the metadata. Do not duplicate it — cite by path
(`docs/2026-11-27-cassano-worst-sentence-openers.md`) and let the reader open it.

## The test

If a file here ever needs a status — superseded by a post, folded into a brief,
abandoned — it is not a capture. Move it to `briefs/`. The answer to a governed
document is never a fifth registry.
