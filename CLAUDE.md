# CLAUDE.md
<!-- PLACEHOLDERS IN THIS FILE:
  factory-sandbox  — human-readable name of the project
  <<LANGUAGE>>      — primary language(s), e.g. "Python 3.11+ / TypeScript 5.4"
  <<PKG_MANAGER>>   — package manager(s), e.g. "uv (backend) + bun (frontend)"
  <<LINT>>          — lint/format toolchain, e.g. "ruff check + ruff format (backend), biome (frontend)"
  <<TEST>>          — test runner(s), e.g. "pytest (backend), vitest (frontend)"
  <<TYPECHECK>>     — type checker(s), e.g. "mypy (backend), tsc --noEmit (frontend)"
-->

Instructions for AI coding agents working in this repository. Read this before making any code changes.

This file covers **how the code is written**. For *what* to build, see `MISSION.md`. For *how the factory operates*, see `FACTORY_RULES.md`. When this file and those conflict, MISSION.md wins on scope, FACTORY_RULES.md wins on process, and CLAUDE.md wins on code style.

---

## Project Overview

**factory-sandbox** — fill in a one-sentence description of what the system does and its architecture.

---

## Tech Stack

**Language(s):** markdown

**Package manager(s):** n/a

**Lint / Format:** n/a

**Tests:** n/a

**Type checking:** n/a

Replace this section with a concrete listing of every significant dependency and its purpose.

---

## Repo Layout

```
factory-sandbox/
├── MISSION.md          # Product scope — factory reads at triage
├── FACTORY_RULES.md    # Factory operational rules — every workflow reads this
├── CLAUDE.md           # This file — code conventions
└── ...                 # Fill in actual layout
```

**Placement rules** (where new files go):
- Document where new files of each type belong

---

## Running the App

```bash
# Document the commands to install deps and start the app
```

---

## Testing

```bash
# Document test commands
```

---

## Lint, Format, Type Check

```bash
# Document the full suite that the validator runs before every commit
```

**Before every commit (what the validator runs):**
```bash
# n/a
# n/a
# n/a
```

---

## Code Conventions

### Naming

- Files: describe naming conventions
- Functions: describe conventions
- Variables: describe conventions

### Imports

- Describe import ordering and grouping

### Error handling

- Describe how errors should be raised and caught

### Types

- Describe type annotation requirements

---

## Database

Document the database layer: ORM vs raw SQL, migration tool, connection pooling, placeholder conventions, naming conventions for tables/columns.

---

## Environment Variables

All env var reads happen in one canonical config module. Add new variables there; import the constant elsewhere.

| Variable | Required | Purpose |
|---|---|---|
| `EXAMPLE_VAR` | yes | Description |

---

## Commit and PR Conventions

- **Commit messages:** conventional commits style — `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `test:`. Subject line under 72 characters. Body explains *why*, not *what*.
- **PR title:** same conventional-commits prefix. Under 72 characters.
- **PR body:** must include `Fixes #N` (or `Closes #N` / `Resolves #N`) on its own line.
- **One issue per PR.** Do not bundle unrelated fixes.

---

## Protected paths (factory auto-rejects PRs touching these)

Document the files implementing security invariants that may only be human-authored:

- `path/to/auth/` — authentication implementation
- `path/to/rate_limit.py` — rate limiting implementation
- Any file that defines hardcoded security constants

---

## Dos and Don'ts (Quick Reference)

**Do:**
- Read MISSION.md and FACTORY_RULES.md before starting any non-trivial task
- Run the full validation suite before declaring a PR done
- Keep all SQL / data-access calls in the designated repository module
- Add tests for every bug fix and every new feature

**Don't:**
- Modify `MISSION.md`, `FACTORY_RULES.md`, or `CLAUDE.md`
- Modify `.github/` or any `.env*` file
- Introduce dependencies without justification
- "Improve" code that was not part of the issue being fixed
