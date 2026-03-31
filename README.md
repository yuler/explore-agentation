# explore-agentation

Super simple Vite + React + `agentation` integration example.

## Setup

```bash
npm install
```

## Run the app

```bash
npm run dev
```

## Start Agentation MCP server (local)

In another terminal:

```bash
npx -y agentation-mcp server
```

The server runs on `http://localhost:4747` by default.

Shortcut:

```bash
npm run agentation-mcp
```

## Enable Agentation sync (optional)

By default, this example uses local-first behavior (no MCP endpoint configured).
To enable sync, run the dev server with:

```bash
VITE_AGENTATION_ENDPOINT=http://localhost:4747 npm run dev:vite
```

Shortcut:

```bash
npm run dev:sync
```

## Cursor MCP

1. Start the MCP server:
   ```bash
   npm run agentation-mcp
   ```
2. In Cursor, add an MCP server at `http://localhost:4747`:
   Settings -> MCP -> Add Server -> URL `http://localhost:4747`
3. Restart Cursor (or reload) after adding the server.

## Connect your coding agent

Configure your AI coding agent to use the MCP server endpoint:

`http://localhost:4747`

The `Agentation` React component in `src/App.jsx` is only loaded in development via `process.env.NODE_ENV`.
