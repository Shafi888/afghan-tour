
    # Afghan Tour - Fullstack (A)

This archive contains a React (Vite) frontend and a FastAPI backend set up for local development.

## Frontend
cd frontend
npm install
npm run dev

## Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

## Deploy
- Frontend: Netlify or Vercel
- Backend: Render or Railway
