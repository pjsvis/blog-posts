---
layout: post
title: "The Web Kept the Shadow and Lost the Body"
date: 2026-10-10T12:00:00 +0000
categories: [systems, web, markdown]
tags: [markdown, diagrams, dark-mode, shared-artifacts, build-artifacts]
published: false
---

# The Web Kept the Shadow and Lost the Body

Two small failures, and one cause underneath both.

The first is a comparison. Google now reads Markdown in its online documents
app. Apple's web apps still cannot show you the text source of a `.md` file. The
second is a diagram exported as a PNG and dropped into a dark-mode Medium
article: the diagram carries a fixed white background, and against a dark page
that white field is the brightest thing on the screen. The eye elides it before
it reads a word of the diagram, and the reader scrolls on to the prose for the
explanation the picture was meant to save them.

## The diagram is a claim about your reader's screen

I want to be precise about what went wrong, because "it doesn't match the theme"
undersells it.

A PNG of a diagram asserts, in its pixels, *the reader's background is white.*
That is a claim about someone else's machine, baked at the producer and shipped
without an argument. It is not a missing feature; it is a default mistaken for a
universal.

And in dark mode the consequence is worse than a miss. The white field becomes
the single loudest element on the page, and it carries **no meaning** — it is
margin. The element that shouts first is the background; the diagram, the thing
that actually compresses meaning, is the thing that loses.

This is why the reader skips the diagram and keeps reading. Not because they
dislike it, but because it spent its salience on nothing.

The fix is not taste, it is a boundary: render vector art with a transparent
ground and let the colour come from the consumer — `currentColor`,
`prefers-color-scheme`, the host's theme tokens. The theme belongs to the reader.
The producer owns the geometry; the reader owns the ground it stands on.

(And note the second-order failure: platforms re-rasterise an SVG on upload and
bake the theme straight back in. The pipeline imposes its frame on the artefact,
with no pause. That is a small, domestic version of a familiar disease.)

## The web kept the shadow and lost the body

Now the larger point, which the Google-versus-Apple comparison only sets up.

Google "supporting Markdown" is a translation layer at the edge — an import and
export filter. It is useful, because you do not lose your corpus when you move
in, but the canonical document stays the proprietary model and the source is a
passing guest. Apple refusing to show the source is the honest version of the
same position: the app's model is the document, and the text is not.

Neither is assimilation. But the interesting failure is not these two products.
It is the web's, and it is the same in both.

Markdown was assimilated as a **build input**. The author's source is consumed at
build time and discarded; the reader receives HTML. The *syntax* spread
everywhere and the *object* spread nowhere. That is why there are a thousand
Markdown renderers and no common frame between them: every standardised renderer
answers *"what HTML does this produce?"* and none answers *"what did the author
write, and may I hold it too?"*

Shared understanding needs an object that both parties can hold. A rendering is
not such an object — it is a broadcast. It carries the producer's assumptions —
their theme, their layout, their standard's choices — and it is consumed once.
You do not share cognition with a broadcast; you receive it.

## Build artefacts are not shared artefacts

Here is the single cause under all three cases.

The web treats Markdown — and diagrams — as **build artefacts**. A build
artefact carries the producer's assumptions and is consumed once. A **shared
artefact** carries the source and defers to the reader's frame.

A build artefact says: *this is what it looked like where I made it.*
A shared artefact says: *this is what it is; make it look right where you are.*

So the complaint that "the web never really assimilated Markdown" is true in
effect and misfiled in cause. The web renders Markdown constantly. It failed to
**keep** it. It kept the shadow on the wall and lost the body that cast it.

## The test

One line, and it settles all three cases:

**Can the reader get the object the author wrote?**

A plain-text source, a vector diagram with a transparent ground, a document that
renders *and* exposes what it is made of — these pass. A themed raster, a
one-way pipeline, a renderer that answers only for its own output — these fail,
however pretty they are.

Fail, and you have not shared a document. You have broadcast one, wearing the
costume of the other.

*— okuda, 2026-10-10*
