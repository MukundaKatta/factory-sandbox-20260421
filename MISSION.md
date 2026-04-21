# Mission
<!-- PLACEHOLDERS IN THIS FILE:
  factory-sandbox    — human-readable name of the project (e.g. "DynaChat")
  plain-text   — one-line stack description (e.g. "FastAPI + React/TypeScript")
  factory-sandbox — describe your project's core capability here. — one paragraph describing what the system does for end users
  - Replace with explicitly forbidden expansion directions    — bullet list of explicitly forbidden expansion directions
  1. Replace with non-negotiable constants/behaviors — numbered list of non-negotiable constants/behaviors
-->

## What factory-sandbox Is

Demo repo for Dark Factory e2e testing

## Who It's For

Users of factory-sandbox who want to accomplish the core use case.

factory-sandbox is not a general-purpose platform, a multi-tenant SaaS, or an extendable framework. It is a focused tool built for a specific purpose. Every feature decision should reinforce that focus.

## Core Capabilities (In Scope)

Document the specific features that factory-sandbox ships with. The factory can implement issues that improve or extend these capabilities.

Replace this section with a concrete enumeration of what the system does:
- Core feature area 1
- Core feature area 2
- Core feature area 3

## Out of Scope (Factory Must Never Build)

The factory is forbidden from accepting issues that expand the product in any of these directions. Issues asking for these things must be rejected at triage.

anything beyond README fixes

## Hard Invariants (Not Tunable by Factory Issues)

These are not features. They are constraints that define what factory-sandbox is. The factory is explicitly forbidden from modifying them even if an issue asks nicely, explains a good reason, or claims it is a bug.

none

## Allowed Evolutions

These are explicitly in scope and the factory can work on them when issues are filed:

- List known planned improvements here
- Architectural migrations that are pre-approved
- UX improvements to existing features

## Quality Standards (Definition of Done)

Every change the factory ships must clear all three gates. A PR that skips any of these is not done.

**Gate 1 — Static checks pass**
- Type-check: zero errors
- Lint: zero warnings
- Format: clean
- Build: succeeds
- Unit and integration tests: all pass

**Gate 2 — UI is discoverable without docs**
- Any new user-facing feature must be usable by a first-time visitor without reading external documentation
- No hidden keyboard shortcuts, no undocumented URL parameters, no "you have to know about this" affordances
- If a feature needs an explanation, the explanation belongs in the UI

**Gate 3 — Full end-to-end regression test**
Every change — bug fix, feature, refactor, docs update that touches runnable code — must pass a full end-to-end test that exercises the core happy path. This regression test is not optional. A PR that skips it is not done, regardless of whether the change "seems unrelated" to the main flow.

## Non-Goals (Things factory-sandbox Is Explicitly Not Trying To Be)

- A platform
- A multi-tenant SaaS
- A general AI assistant
- A monetized product
- A developer API

factory-sandbox is a focused tool. When in doubt, the answer is "that's out of scope."
