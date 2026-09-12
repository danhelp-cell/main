# CLAUDE.md

This file provides guidance for AI assistants (including Claude) working with this repository.

## Repository Overview

This is the `danhelp-cell/main` repository. It contains a small Node.js +
Express web application (a JSON API plus a static frontend) that serves as the
project's foundation, along with its Cloud Agent environment configuration.

**Remote:** `origin` points to a local Git proxy.
**Primary branch:** `main`.

## Project Structure

```
.
├── CLAUDE.md                 # This file — AI assistant guidance
├── README.md                 # Project overview and usage
├── package.json              # Scripts and dependencies
├── eslint.config.js          # ESLint flat config
├── src/
│   ├── app.js                # Express app factory (routes + static serving)
│   └── server.js             # HTTP server entry point
├── public/                   # Static frontend (HTML/CSS/JS)
├── test/                     # Automated tests (node:test)
└── .cursor/
    └── environment.json      # Cloud Agent environment config
```

> **Note:** Update this section as directories and files are added to the project.

## Development Workflow

### Branching

- Feature branches should follow the pattern `claude/<description>-<session-id>` when created by AI assistants.
- Keep commits focused and atomic — one logical change per commit.
- Write clear, imperative-mood commit messages (e.g., "Add user authentication module").

### Building & Running

- `npm ci` — install dependencies from the lockfile.
- `npm run dev` — start the dev server with live reload on http://localhost:3000.
- `npm start` — start the server (production-style).

### Testing

- `npm test` — run the test suite using Node's built-in test runner (`node --test`).

### Linting & Formatting

- `npm run lint` — lint the codebase with ESLint (flat config in `eslint.config.js`).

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
| `README.md` | Project overview and usage |
| `package.json` | Scripts and dependencies |
| `src/app.js` | Express app factory (routes + static serving) |
| `src/server.js` | HTTP server entry point |
| `.cursor/environment.json` | Cloud Agent environment config |

> **Note:** Expand this table as the project grows.

## AI Assistant Guidelines

When working in this repository:

1. **Read before writing** — Always read existing files before modifying them.
2. **Minimal changes** — Only change what is necessary to complete the task. Do not refactor, add comments, or "improve" unrelated code.
3. **No over-engineering** — Avoid premature abstractions, unnecessary error handling for impossible cases, or features that were not requested.
4. **Security first** — Never commit secrets or credentials. Validate inputs at system boundaries. Avoid common vulnerabilities (injection, XSS, etc.).
5. **Update this file** — When adding significant infrastructure (build tools, test frameworks, CI/CD), update the relevant sections of this document.
6. **Commit discipline** — Make atomic commits with clear messages. Do not bundle unrelated changes.
