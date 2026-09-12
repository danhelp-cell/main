# main

A small Node.js + Express web application that serves as the foundation for the
`danhelp-cell/main` repository. It exposes a tiny JSON API and a modern static
frontend, and comes wired up for Cloud Agents.

## Requirements

- Node.js >= 20 (developed against Node 22)
- npm

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server with live reload on http://localhost:3000
```

Then open http://localhost:3000 and submit a name to call the greeting API.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the server with `--watch` live reload |
| `npm start` | Start the server (production-style) |
| `npm test` | Run the test suite (Node's built-in test runner) |
| `npm run lint` | Lint with ESLint |

The server port can be overridden with the `PORT` environment variable
(defaults to `3000`).

## API

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Health check: `{ "status": "ok", "uptime": <seconds> }` |
| `GET` | `/api/greeting?name=<name>` | Returns `{ "message": "Hello, <name>!", "name": "<name>" }` (defaults to `world`) |

## Project structure

```
.
├── src/
│   ├── app.js        # Express app factory (routes + static serving)
│   └── server.js     # HTTP server entry point
├── public/           # Static frontend (HTML/CSS/JS)
├── test/             # Automated tests
├── eslint.config.js  # ESLint flat config
└── .cursor/
    └── environment.json  # Cloud Agent environment config
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cloud Agent environment:

- `install`: `npm ci`
- `terminals`: a `dev-server` terminal running `npm run dev`
- `ports`: exposes `3000`
