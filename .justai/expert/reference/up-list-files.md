---
tags:
  - up-list-files
  - reference
  - flownet
  - node
  - glob
  - filesystem

summary: |
  The reference for `@fnet/up-list-files` (`fnet-up-list-files`): walks up from `dir`
  toward the filesystem root calling `@fnet/list-files` at each level until files match the
  relative glob `pattern` (returning paths relative to `dir`, absolute paths when
  `absolute: true`, or `null` if none match). Covers input/output contract, errors on
  absolute patterns, built-in `up-list-files:` flow step composition, and build/test/run.

queries:
  # Questions
  - "How does @fnet/up-list-files walk parent directories?"
  - "What does @fnet/up-list-files return when no files match?"
  - "Why does @fnet/up-list-files throw on an absolute pattern?"
  - "Where does the Flownet CLI use @fnet/up-list-files?"

  # Noun/keyword phrases
  - "@fnet/up-list-files input output"
  - "up-list-files nodir dot absolute ignore"
  - "fnet-up-list-files CLI"

  # Imperative/task forms
  - "Locate files matching a glob in the current or nearest parent directory"
---

# `@fnet/up-list-files`

## What it is for

Tools and flows running inside a nested project subdirectory often need to locate workspace
markers, config files, or matching assets in the current directory or the nearest enclosing
ancestor directory. `@fnet/up-list-files` composes `@fnet/list-files` with an upward directory
walk: it checks `dir`, then each parent directory in turn, stopping at the first directory
that yields matches.

## Input

| Field | Default | Description |
|---|---|---|
| `dir` | `process.cwd()` | Starting directory (resolved via `path.resolve`). |
| `pattern` | `["*"]` | Relative glob pattern string or array of relative glob patterns. Throws if `pattern` is not a string/array or contains an absolute path. |
| `nodir` | `false` | When `true`, excludes directories from results. |
| `dot` | `true` | Include dotfiles in matching. |
| `absolute` | `false` | When `true`, returns absolute paths from `@fnet/list-files`; when `false`, returns paths relative to the starting `dir` (e.g. `../../marker.fnet`). |
| `ignore` | none | Pattern string or array of patterns to ignore. |
| `follow` | `false` | Follow symbolic links. |
| `matchBase` | `false` | Match patterns without slashes against file basenames. |
| `verbose` | `false` | Logs each directory as it is searched. |

## Output

Synchronous function returning:
- `string[]`: matched file paths from the first matching directory (relative to starting `dir`,
  or absolute when `absolute: true`).
- `null`: when no directory matches before reaching `path.parse(currentDir).root`.

## Who composes it

- **Flownet CLI built-in flow step** (`fnetai/cli`): registered in
  `src/builder/runtimes/bun/flow-builder.js` as `npmBlock({ key: 'up-list-files', npm: '@fnet/up-list-files', master: 'pattern' })` and listed in `@fnet/cli`'s `dependencies`.
- **Composed dependency**: delegates per-directory glob matching to `@fnet/list-files`.

## Build, test, and run

```bash
# Build ESM/CJS library, CLI (dist/cli/esm), and TypeScript declarations (dts: true)
fnode build

# Run unit tests against the built ESM output
bun test test

# Run the built CLI locally
fnode cli --pattern 'package.json' --nodir
```

The package builds with `dts: true`, `app: false`, `iife: false` on the `node` runtime
(moving to `bun` is tracked in `fnetai/cli#196`).
