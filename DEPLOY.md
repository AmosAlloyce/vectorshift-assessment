# VectorShift Assessment — Vercel Deployment Guide

The project deploys as **two separate Vercel projects** from the same GitHub repo.
Anyone with the frontend URL will be able to build pipelines, connect nodes, and
hit Submit to get live DAG analysis results — no local setup required.

---

## Prerequisites

- A [GitHub](https://github.com) account
- A [Vercel](https://vercel.com) account (free tier is fine)

---

## Step 1 — Push to GitHub

```bash
cd proj/

# Create a new repo on github.com (name it e.g. vectorshift-assessment)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/vectorshift-assessment.git
git branch -m master main
git push -u origin main
```

---

## Step 2 — Deploy the Backend

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → pick your repo
2. **Root Directory** → type `backend` → click Continue
3. **Framework Preset** → Other
4. Leave all build settings blank
5. Click **Deploy**
6. Once deployed, copy the URL — e.g. `https://vectorshift-assessment-backend.vercel.app`

> The backend uses FastAPI + **Mangum** (the ASGI adapter that makes FastAPI work on
> Vercel serverless). All routes are handled by `main.py` via `@vercel/python`.

---

## Step 3 — Deploy the Frontend

1. Go to [vercel.com/new](https://vercel.com/new) → **Import** the same repo again
2. **Root Directory** → type `frontend` → click Continue
3. **Framework Preset** → Create React App (auto-detected)
4. Expand **Environment Variables** and add:
   - **Name:** `REACT_APP_BACKEND_URL`
   - **Value:** `https://vectorshift-assessment-backend.vercel.app` ← your URL from Step 2
5. Click **Deploy**

---

## What visitors can do

Once both are live, anyone with the frontend URL can:

- Drag any of the **9 node types** (Input, Output, LLM, Text, Filter, Transform, Merge, API Call, Conditional) onto the canvas
- Connect nodes by dragging between handles
- Type `{{variableName}}` in a Text node to auto-generate input handles
- Click **Submit Pipeline** to send the graph to the backend and receive:
  - Number of nodes
  - Number of edges
  - Whether the pipeline forms a valid DAG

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
# Defaults to http://localhost:8000 when REACT_APP_BACKEND_URL is not set
```
