**Welcome to the Path2Tech project**

This repository contains a self-hosted frontend and a simple local backend for development.

Getting started

1. Install frontend deps: `npm install`
2. Start the backend (from the `server` folder):

```powershell
cd server
npm install
npm run dev
```

3. Start the frontend (project root):

```powershell
npm run dev
```

The backend persists data to `server/data.json` by default (or SQLite if `better-sqlite3` is installed).

Notes

- The project no longer depends on external Base44 services — it uses the local Express backend under `/server` for auth, entities, and the LLM invoke endpoint.
- If you plan to use the LLM integration, configure the required API keys in your environment or adapt the Python script in `server/python_scripts/invoke_llm.py`.

Run the app: `npm run dev`

If you need help, open an issue in the repository.
