# fledge-demo

A bookmark API built with [Hono](https://hono.dev) + [Bun](https://bun.sh), managed with [fledge](https://github.com/CorvidLabs/fledge).

This project demonstrates how fledge manages the full dev lifecycle for a TypeScript web API: task running, dependency analysis, code metrics, environment diagnostics, and changelog generation.

## Quick Start

```bash
bun install
bun run dev
```

The API runs at `http://localhost:3000`.

## API

```
GET    /health              Health check
GET    /bookmarks           List all bookmarks
GET    /bookmarks?tag=x     Filter by tag
GET    /bookmarks/:id       Get one bookmark
POST   /bookmarks           Create bookmark (JSON: url, title, tags)
DELETE /bookmarks/:id       Delete bookmark
```

## Using fledge

```bash
fledge run              # List available tasks
fledge run test         # Run tests
fledge run ci           # Full CI pipeline
fledge deps             # List dependencies from bun.lock
fledge deps --json      # Structured dependency report
fledge metrics          # Lines of code by language
fledge doctor           # Environment health check
fledge changelog        # Generate changelog from tags
fledge checks           # CI status from GitHub
```

## Project Structure

```
src/
  index.ts              Server entry point
  store.ts              In-memory bookmark store
  store.test.ts         Store unit tests
  routes/
    health.ts           Health endpoint
    bookmarks.ts        Bookmark CRUD endpoints
    bookmarks.test.ts   API integration tests
fledge.toml             Task definitions
```

## License

MIT
