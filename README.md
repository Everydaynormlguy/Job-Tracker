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

Screenshots:

login page

<img width="1912" height="884" alt="Screenshot 2026-04-20 090328" src="https://github.com/user-attachments/assets/273cc11d-369a-4d64-999f-2ce0716f274e" />

New Account

<img width="1911" height="878" alt="Screenshot 2026-04-20 090929" src="https://github.com/user-attachments/assets/9210a560-b8ce-48d9-a28e-6e6f9f200684" />

Dashboard

<img width="1915" height="877" alt="Screenshot 2026-04-20 090708" src="https://github.com/user-attachments/assets/daeb0716-eb6e-4719-a3c4-48612c55578b" />

Job Board

<img width="1874" height="883" alt="Screenshot 2026-04-20 090754" src="https://github.com/user-attachments/assets/cddf431a-63ea-4cb4-b242-de1f641aa6a0" />

Analytics

<img width="1878" height="873" alt="Screenshot 2026-04-20 090820" src="https://github.com/user-attachments/assets/df8d8a10-f6d7-4ae4-82c8-d4fc34ff9723" />

Resumes

<img width="1908" height="873" alt="Screenshot 2026-04-20 090841" src="https://github.com/user-attachments/assets/9a9d2224-3b0b-4b06-ba89-60848233a370" />

Reminders

<img width="1906" height="871" alt="Screenshot 2026-04-20 090904" src="https://github.com/user-attachments/assets/fe382fcf-6282-42f9-9c81-db7447696bdc" />






