# Apollo

A small **mission log** web app built with [Next.js](https://nextjs.org/) (App Router) and TypeScript. Record transmissions and view the flight log in real time.

## Getting started

```bash
npm ci          # install dependencies
npm run dev     # start the dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint with eslint-config-next
```

## Project structure

- `app/page.tsx` — mission log UI (client component).
- `app/api/entries/route.ts` — REST API for reading and creating log entries.
- `lib/store.ts` — in-memory data store for log entries.

## API

- `GET /api/entries` — list all entries (newest first).
- `POST /api/entries` — create an entry. Body: `{ "author": string, "message": string }`.

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment:

- `install`: `npm ci`
- `start`: `npm run dev`
