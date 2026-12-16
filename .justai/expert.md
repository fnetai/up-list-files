---
tags:
  - up-list-files
  - flownet
  - index
  - node
  - glob
  - filesystem

summary: |
  The index for `fnetai/up-list-files` (`@fnet/up-list-files`, bin `fnet-up-list-files`): a
  Flownet node and CLI that searches a directory and climbs parent directories until it finds
  files matching relative glob pattern(s) via `@fnet/list-files`, returning relative or
  absolute paths (or `null` if none match). Composed as the built-in `up-list-files:` flow
  step in the Flownet CLI.

queries:
  # Questions
  - "What is @fnet/up-list-files?"
  - "How does the up-list-files: step in a Flownet flow work?"
  - "How do I search upward through parent directories for files matching a glob?"

  # Noun/keyword phrases
  - "@fnet/up-list-files"
  - "fnet-up-list-files"
  - "up-list-files: flow step"

  # Imperative/task forms
  - "Find matching files in the current directory or nearest ancestor directory"
---

# `@fnet/up-list-files`

A Flownet node and CLI (`fnet-up-list-files`) that matches relative glob patterns via
`@fnet/list-files` starting in `dir` and climbing ancestor directories until a directory
produces matches or the filesystem root is reached.

| Document | What it answers |
|---|---|
| [reference/up-list-files.md](expert/reference/up-list-files.md) | What it is for, upward search behavior, input/output contract, where Flownet composes it, and how to build, test, and run it. |

Sources synced with it: `src/` (the node) and `fnet/` (its input schema and how-to).
