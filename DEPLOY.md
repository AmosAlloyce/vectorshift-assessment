# VectorShift Assessment — Vercel Deployment Guide

Two separate Vercel projects are required: one for the **frontend** and one for the **backend**.

---

## 1. Deploy the Backend (Python/FastAPI)

```bash
cd backend
npx vercel
```

- When prompted, create a new project (e.g. `vectorshift-backend`)
- After deployment, copy the **Production URL** (e.g. `https://vectorshift-backend.vercel.app`)

> The `vercel.json` in `/backend` routes all requests through `main.py` via `@vercel/python`.

---

## 2. Deploy the Frontend (React)

```bash
cd frontend

# Set the backend URL as an env var BEFORE building
# In Vercel dashboard → Project Settings → Environment Variables, add:
#   REACT_APP_BACKEND_URL = https://vectorshift-backend.vercel.app

npx vercel --env REACT_APP_BACKEND_URL=https://vectorshift-backend.vercel.app
```

- Framework Preset: **Create React App**
- Build Command: `npm run build`
- Output Directory: `build`

The `vercel.json` in `/frontend` ensures client-side routing works.

---

## 3. CORS

The backend already allows all origins (`allow_origins=["*"]`).  
For production, replace `"*"` with your Vercel frontend URL in `backend/main.py`.

---

## Local Development

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend (separate terminal)
cd frontend
npm install
npm start
# Uses http://localhost:8000 by default (REACT_APP_BACKEND_URL not set)
```
