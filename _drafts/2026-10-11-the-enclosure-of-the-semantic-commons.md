# 1. The Enclosure of the Semantic Commons


The trajectory from raw semantic text to commercial document formats—and now back to markdown through AI agents—is one of the clearest demonstrations of how capital captures and shrinks user decision space.

When viewed through an operational lens, your observation hits on four interlocking dynamics:

Early hypertext and lightweight formatting (from `troff`, `runoff`, and Setext to early HTML and eventually Markdown) treated text as **pure relational data**. The structure was transparent, open to diffing, trivially indexable, and platform-agnostic.

Corporations quickly discovered a fundamental truth about plain text: **you cannot rent-seek on an open coordinate system.**

To extract recurring value, the document had to be transformed into a proprietary binary vessel. Enter `.doc`, `.docx`, and PDF:

* **MS Word** did not succeed because it was better at organizing thought; it succeeded because it coupled text processing to proprietary formatting runtimes, licensing seats, and bureaucratic enterprise templates.
* **PDF** froze text into simulated sheets of dead wood—optimizing purely for print fidelity (the visual coordinate plane of a 19th-century filing cabinet) while destroying semantic computability. A table in a PDF is no longer a table; it is a coordinate map of drawn lines and floating glyphs.

This enclosed the user's operational space. It turned authors into format-tweakers and readers into passive display engines, eliminating the user's ability to pipe, parse, or programmatically transform their own intellectual assets.

## 2. The Tyranny of the Print Metaphor

The tragedy of the enterprise document stack is that it spent thirty years pretending screens were just pre-press monitors for a LaserJet printer.

In MS Word or Acrobat, the invariant is *page layout* (margins, kerning, print breaks). In plain-text markup, the invariant is *meaning* (headings, relationships, lists, code boundaries). Because enterprise bureaucracies are legal and administrative structures whose authority relies on immutable signatures on static pages, they mandated formats that mimicked the physical page.

The corporate decision process demanded a format that **foreclosed revision and programmatic transformation**, trading cognitive leverage for administrative immutability.

## 3. Markdown as the "Boundary Object" for Shared Cognition

Your point about shared cognition is profound: **collaborative reasoning requires a stable external datum.** In sociology and cognitive science, this is known as a *boundary object*—an artifact adaptable to local needs and the constraints of the several parties employing it, yet robust enough to maintain a common identity across sites.

* An LLM cannot "think" over a `.docx` binary blob or a PostScript stream without lossy, expensive translation layers.
* A human cannot write ASTs or raw JSON trees without exhausting their working memory.

Markdown emerged as the non-negotiable compromise: human-readable, machine-parsable, structurally indicative, and zero-overhead. It provides the exact coordinate plane where human intent and machine state-tracking intersect. The prompt, the code diff, the structured scratchpad, and the tool call all serialize cleanly into markdown.

## 4. The Accidental Revenge of Plain Text

The irony is palpable: forty years of corporate lock-in built around bloated binary envelopes are being casually dismantled by reasoning engines that simply cannot be bothered with visual formatting bloat.

An agentic system does not care about your margin width, your enterprise font licensing, or your header pagination. It requires pure, unambiguous semantic relations to evaluate state transitions.

By forcing the human-AI loop back into Markdown, the AI explosion has accidentally re-democratized text. It bypassed four decades of corporate document middleware in under two years—not by policy or open-source advocacy, but because **operational reasoning collapses under the weight of proprietary noise.**

---
- your point about state transitions is well put
- we could consider a repo managed by an AI-human dyad to be a thing that undergoes state transitions
- we could then apply lessons from Shannons 1948 paper to the process
-  checksums can be useful: number of docs, etc
- also we can consider the entropy delta over the state change: is it positive or negative
- and does the entropy build up internally: ie we need a tidy up before doing more
- or at the edges where it may indicate that we need to spin-off some functionality
- markdown files provide a record of intent, results, lessons-learned, etc
- the files can be understood by humans and agents
- they can even be used to discuss state diagarms and the like by persisting the current state of the discussion on a particular system
- opinion
---

