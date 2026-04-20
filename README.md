# Trackwise Job Tracker

A SaaS-style job tracking system with a Node/Express/MongoDB API and a React/Vite dashboard.

## Features

- JWT signup/login with bcrypt password hashing
- Protected REST APIs for jobs, resumes, and reminders
- Job CRUD with status flow: Applied, Interview, Offer, Rejected
- Kanban board with drag-and-drop status updates
- Dashboard analytics, weekly activity, status distribution, and resume performance
- Resume upload with Multer and local file URLs
- Follow-up reminders with a basic cron trigger
- Insight cards based on application behavior

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
frontend/
  src/
    api/
    components/
    context/
    hooks/
    pages/
```

## Setup

1. Install dependencies:

```bash
cd backend
npm install
cd ../frontend
npm install
```

2. Configure the backend:

```bash
cd backend
copy .env.example .env
```

Set `MONGO_URI` and `JWT_SECRET` in `backend/.env`.

3. Start MongoDB locally, then run the apps in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Frontend: http://localhost:5173

Backend health check: http://localhost:5000/api/health
