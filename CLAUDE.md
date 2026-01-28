# CLAUDE.md

This file provides guidance for AI assistants (including Claude) working with this repository.

## Repository Overview

This is a newly initialized repository (`danhelp-cell/main`). It does not yet contain application code, build tooling, or tests. This document should be updated as the project evolves.

**Remote:** `origin` points to a local Git proxy.
**Primary branch:** `main` (not yet created — the repository has no commits).

## Project Structure

```
.
├── CLAUDE.md          # This file — AI assistant guidance
└── .git/              # Git repository metadata
```

> **Note:** Update this section as directories and files are added to the project.

## Development Workflow

### Branching

- Feature branches should follow the pattern `claude/<description>-<session-id>` when created by AI assistants.
- Keep commits focused and atomic — one logical change per commit.
- Write clear, imperative-mood commit messages (e.g., "Add user authentication module").

### Building & Running

_No build system configured yet._ Update this section when a build tool (e.g., npm, cargo, make, gradle) is added.

### Testing

_No test framework configured yet._ Update this section when tests are introduced.

### Linting & Formatting

_No linter or formatter configured yet._ Update this section when tooling is added.

## Coding Conventions

The following general conventions should be followed until project-specific standards are established:

- Prefer clarity over cleverness.
- Keep functions and modules small and focused.
- Use meaningful, descriptive names for variables, functions, and files.
- Avoid introducing dependencies unless clearly necessary.
- Do not commit secrets, credentials, or `.env` files.

## Key Files

| File | Purpose |
|------|---------|
| `CLAUDE.md` | AI assistant guidance (this file) |

> **Note:** Expand this table as the project grows.

## AI Assistant Guidelines

When working in this repository:

1. **Read before writing** — Always read existing files before modifying them.
2. **Minimal changes** — Only change what is necessary to complete the task. Do not refactor, add comments, or "improve" unrelated code.
3. **No over-engineering** — Avoid premature abstractions, unnecessary error handling for impossible cases, or features that were not requested.
4. **Security first** — Never commit secrets or credentials. Validate inputs at system boundaries. Avoid common vulnerabilities (injection, XSS, etc.).
5. **Update this file** — When adding significant infrastructure (build tools, test frameworks, CI/CD), update the relevant sections of this document.
6. **Commit discipline** — Make atomic commits with clear messages. Do not bundle unrelated changes.
