# ai-app

A minimal Node.js HTTP application. No external dependencies.

## Requirements

- Node.js 18 or newer

## Install

No dependencies to install.

```bash
npm install
```

## Run

```bash
npm start
```

The server listens on `0.0.0.0:$PORT` (default `3000`).

## Endpoints

- `GET /` — HTML landing page
- `GET /health` — JSON liveness probe `{ "status": "ok" }`
- `GET /api/info` — JSON runtime info (node version, platform, cwd, time)

## Preview

Once running, the live preview is served on port 3000.
