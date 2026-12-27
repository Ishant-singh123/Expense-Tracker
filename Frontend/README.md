# Ledgerly (expense tracker)

React + Vite frontend for a FastAPI + Oracle backend.

## Run

1. Make sure Oracle is running.
2. In `Backend/`: activate the venv, then `uvicorn main:app --reload` (port 8000).
3. In `expense-tracker/`: `npm install`, then `npm run dev`, and open http://localhost:5173.

API calls live in `src/services/expenseService.js`. Requests to `/api` are proxied to
`http://127.0.0.1:8000` (see `vite.config.js`). The proxy only exists in `npm run dev` and `npm run preview`.
Profile and theme settings are not part of the API.
