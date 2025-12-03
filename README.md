# Afghan Tour - Fullstack

This repository contains a React (Vite) frontend and a FastAPI backend prepared for local development and easy deployment.

## Project structure

- `frontend/` — React (Vite) frontend app. Build with `npm run build` for deployment.
- `backend/` — FastAPI backend (SQLite for development). Run with Uvicorn.
- `docker-compose.yml` — Optional: run backend and frontend with Docker for local testing.
- `README.md` — This file.

## Frontend (local)

```bash
cd frontend
npm install
npm run dev
# build for production
npm run build
# serve
npm run preview
