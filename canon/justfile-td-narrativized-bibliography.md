---
title: "Narrativized Bibliography: Just and TD — Tool Lineage and Design Rationale"
date: 2026-07-04
type: narrativized-bibliography
tags: [justfile, td, task-management, command-runner, agent-workflow, tools]
status: active
---

# Narrativized Bibliography: Just and TD

**Purpose:** Background context for the post on the justfile as human-agent communication protocol. This is *not* a standard bibliography — it's a narrative account of the tools' origins, design rationale, and connection to the problems they solve.

**Note:** This document is for the *writer's* background, not for citation in the post itself. The post should reference `just` and `td` as familiar tools without heavy citation.

---

## Part I: The `just` Command Runner

### Origin

`just` is a command runner written in Rust by Casey Rodarmor, first released in 2016. It is, essentially, a modern replacement for Make — but designed with the lessons of forty years of Make's problems baked in.

Casey Rodarmor is the same person who created the `rip` archive manager (an alternative to `tar`), which tells you something about his design philosophy: tools that are fast, correct, and do one thing well. He is associated with the Jane Street functional programming community (OCaml), which likely explains the preference for explicit over implicit, and for compile-time checking over runtime surprises.

### Why Make Was Broken

Make was designed in 1976 for a specific problem: compiling C programs where the dependency graph of source files matters. It solved that problem well. The trouble is that people started using it for everything else — shell scripts wrapped in Make syntax, project automation, CI/CD pipelines — and Make was never designed for those use cases.

The fundamental problems with Make:

1. **Tab enforcement.** Makefiles require tabs for indentation. Spaces look identical in most editors. A Makefile with spaces instead of tabs silently does nothing rather than running the recipe. This is the most common Makefile error, and it's completely avoidable.

2. **Implicit recipe execution.** Make has a large library of implicit rules ("any `.c` file can be compiled with `$(CC) $(CFLAGS) -c`"). This is useful for building C programs and catastrophic for automation scripts where you want exactly what you specified and nothing more.

3. **Global variables by default.** Makefile variables are global unless explicitly marked as recipe-local. This causes hard-to-debug interactions between recipes.

4. **No environment variable inheritance by default.** Make strips the environment. You have to explicitly pass variables through.

5. **Single recipe name collision.** Only one recipe with a given name is allowed. You can't have a `test` recipe in a subdirectory without namespace conflicts.

### What `just` Does Differently

`just` solves all of these problems while keeping the core Make concept (recipes with dependencies) intact:

1. **Shebang recipes.** `just` recipes can be written in any language. A `just` recipe starting with `#!/bin/bash` runs bash; `#!/usr/bin/env python3` runs Python. This means `just` is a general-purpose command runner, not just a C build tool.

2. **Colon-free dependencies.** Recipes can depend on other recipes without the dependency graph being the primary syntax. This makes `just` files readable as documentation rather than a DAG visualization.

3. **Environment variables as first-class citizens.** `just` passes environment variables through by default, reads `.env` files when present, and supports setting environment variables inline in recipes.

4. **Aliases.** Any recipe can have aliases — alternative names. This means you can have `just b` as shorthand for `just build`, `just t` for `just test`, etc.

5. **Per-recipe attribution.** Recipe names, aliases, and docstrings appear in `just --list`, making the justfile self-documenting.

### Why This Matters for Human-Agent Communication

The key insight is that `just` was designed with *human legibility* as a primary concern, not an afterthought. The `--list` output is designed to be read by humans. The recipe syntax is designed to look like documentation. The error messages are designed to be actionable.

This is why `just orient` works as a communication protocol: it was *already* designed to project state to a human. The agent just reads the same output.

### Key Reference

- Rodarmor, Casey. "just — Command Runner." GitHub: [github.com/casey/just](https://github.com/casey/just). The README is excellent and covers the design rationale in Rodarmor's own voice.

### The Justfile as API

One way to think about `just` in the human-agent context: the justfile is an API for the human to expose session state to the agent. The agent doesn't need to know how `git status` works — it just runs `just orient` and gets structured output.

This is the key abstraction: **the justfile wraps complexity behind a stable interface**. The human controls what the interface exposes. The agent consumes it without caring about the implementation.

---

## Part II: The `td` Task Management System

### The Problem TD Solves

TD is a minimal task management system designed for a specific workflow: solo knowledge work where tasks have context that lives outside the task manager.

The standard task management problem: tools like Todoist, Things, OmniFocus, and even Org Mode are designed for task tracking, not for preserving the *context* that makes a task actionable. A task that says "write blog post" is nearly useless three weeks later when you return to it. A task that says "write blog post — thesis drafted, bibliography done, brief at `briefs/2026-07-04-brief-patriarchy-communism-link.md`" is immediately actionable.

TD is designed around the principle that **tasks should carry their context with them**, and that **task state should be queryable by downstream tools** (like agents).

### TD Core Concepts

**Tasks** are text files in a specific directory structure. Not a database, not a proprietary format — plain text files that can be edited with any tool, version-controlled, and read by any process.

**Sessions** are the key concept. A `td` session is a named context for tasks. When you start a new task session (`td usage --new-session`), TD resets its view of the task queue for that session. This means the human can have multiple independent task contexts (one per project, one per conversation thread) without them bleeding into each other.

**Usage** is TD's primary command. `td usage -q` shows the current task queue. `td usage --new-session` creates a new session. `td session "name"` labels the current session. The command-line interface is designed to be scriptable and to output machine-readable text.

### Why TD for Human-Agent Work

The connection to human-agent communication: when an agent runs `just orient` and sees `td usage -q` output, it sees the same thing the human sees. The task queue is a **shared state channel** between human and agent.

This is the critical property: the task queue is not just a to-do list. It's a **communication medium**. The human updates it to tell the agent what to work on. The agent reads it to know what the human wants. Both parties see the same state.

The alternative — having the human tell the agent what to work on verbally — is high-friction, non-persistent, and prone to the "silent-priority problem" (the human thinks one thing, says another, the agent does a third).

### TD and the Session Identity Problem

One underappreciated aspect of TD: it solves the **session identity problem** in human-agent work.

Agents don't naturally know when a new conversation thread represents a new session. A human can look at a terminal and see "I've been working on X" vs. "this is a new thread." An agent needs explicit signaling.

`td usage --new-session` at the start of a conversation tells the agent: "this is a new session, I have no context from previous threads, start fresh." The agent can then run `just orient` and establish its state from the justfile, not from context inherited from a previous session.

This is the same problem that `just orient` solves for project state — TD solves it for task state.

### Key TD Commands

| Command | What it does | Why it matters for agents |
|---------|-------------|--------------------------|
| `td usage --new-session` | Reset task queue for new session | Signals fresh start |
| `td usage -q` | Show current task queue | Shared state channel |
| `td session "name"` | Label the current session | Human can communicate context |
| `td next` | Show highest-priority task | Agent can self-direct |

---

## Part III: The Connection — Why These Two Tools Work Together

### The Layered State Problem

Human-agent collaboration involves multiple layers of state:

1. **Project state** — what branch, what files, what changed recently
2. **Task state** — what should be worked on next
3. **Machine state** — what processes are running, what's the environment
4. **Session state** — is this a new session or a continuation

Most human-agent failures happen because one or more of these layers is misaligned. The agent is on the wrong branch. The human thinks the agent knows about task X but the agent has no visibility. The session was reset but the agent still has old context.

### Why `just` and `td` Together

`just` handles layers 1 and 3 (project state and machine state). `td` handles layers 2 and 4 (task state and session state).

Together, they give the agent a complete picture of where it is and what it should do — without the human having to repeat information that lives in these tools.

The key design property both share: **they output human-legible text that is also machine-readable**. This is not accidental. It's a design choice that makes them work well as communication intermediaries between human and agent.

### The Orientation Pattern

The pattern `just orient` implements is:

```
run just orient
  → show project state (branch, status, recent commits)
  → run td usage -q
  → show task state (current queue, priority)
  → show environment (optional)
  → human sees same output as agent
  → human corrects if needed, else "proceed"
```

This is a **bidirectional context projection**: the agent projects what it knows; the human projects what they know; both see the same state. Discrepancies are visible immediately and correctable without a full context reset.

### Why Not Use a Different Tool?

The question worth asking: why not use a general-purpose tool like a wiki, Notion, or a shared document for this?

The answer is **impedance mismatch**. A wiki entry for "current project state" requires the human to update it manually. A shared document requires both parties to be in the same document. A Notion database requires API access and isn't readable from a terminal.

`just` and `td` are command-line tools that output text. They don't require a web browser, a GUI, or a network connection. They work in the same environment the agent lives in. And they're already part of the developer's workflow, which means the human maintains them without additional effort.

The post should make this case implicitly: these tools work because they're already in the environment, they output text, and they require no additional infrastructure. They're not purpose-built for human-agent communication — they're purpose-built for developer workflow, and human-agent communication inherits the benefits.

---

## Summary for the Post

The post doesn't need to cite these sources directly. The tool lineage is context for the writer, not for the reader.

What the post *does* need to communicate:

1. **`just`** is a Rust-based command runner that replaced Make for general-purpose automation. It was designed with human legibility as a primary concern. Its `--list` output is designed to be read by humans. This is why `just orient` works as a communication protocol.

2. **`td`** is a minimal task management system where tasks are plain text files and sessions are first-class. It was designed for solo knowledge work where tasks carry context. Its `-q` output is designed to be read by humans and agents alike. This is why `td usage -q` in `just orient` works as a shared task channel.

3. **Together** they solve the layered state problem in human-agent collaboration: project state, machine state, task state, and session state — all visible to both parties, all readable from the terminal, all maintained as part of the human's normal workflow.

The post's thesis: *the justfile is a low-friction protocol for communicating session context because the tools it wraps were already designed for human legibility. `just orient` works because Casey Rodarmor designed `just` to output readable text, and TD was designed to output readable task state. The agent just reads what was already there.*

---

*Background document for post drafting. Not for citation in post.*