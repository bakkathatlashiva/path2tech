Path2Tech backend (Express + MongoDB)

Quick start:

1. Install dependencies

```bash
cd server
npm install
```

2. Configure environment (see `.env.example`)

3. Start the server

```bash
npm run dev
# or
npm start
```

The server exposes a minimal `/api` surface for frontend interaction:

- `GET /api/auth/me` — returns a development user
- `POST /api/entities/:entityName/*` — `filter`, `create`, `update`, `delete`
- `POST /api/integrations/core/invokellm` — runs a Python script and returns its JSON output

Replace the Python script with a real LLM integration as needed.
