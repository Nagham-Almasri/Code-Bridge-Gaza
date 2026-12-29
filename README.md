# CodeBridge Gaza

A career and learning platform for developers in Gaza. Developers build a profile and a CV, take courses, apply to jobs and get advice from an AI career assistant. Companies post jobs and review applicants. An admin keeps the platform safe and up to date.

Graduation project, Al-Azhar University - Gaza.

| | |
|---|---|
| **Live site** | https://code-bridge-gaza-eight.vercel.app |
| **API** | https://code-bridge-gaza-f634.onrender.com |

> The API runs on Render's free plan and sleeps when idle, so the first request after a while can take up to a minute.

## Features

### Developers (USER)
- Sign up with email verification (one-time code), log in, reset a forgotten password.
- Profile with major, experience level, skills and a photo.
- **Jobs:** browse and filter jobs, see jobs recommended for your skills, apply with your CV and follow your applications.
- **Courses:** browse and get recommended courses, enroll, mark lessons as completed and track your progress.
- **CV generator:** fill in your CV once, preview it, download it as a PDF or share it.
- **AI career assistant:** chat with an assistant (Google Gemini) that knows your profile and suggests learning roadmaps, interview tips and next steps. It answers in the language of your question.
- Personal dashboard with your applications, courses and progress.

### Companies (COMPANY)
- Company sign up; the admin verifies the company before its jobs go live.
- Post, edit, close and delete jobs. New jobs wait for admin approval.
- Review the applicants of each job, open their CVs, and accept or reject them (the applicant gets an email).
- Company profile, logo and dashboard.

### Admin (ADMIN)
- Dashboard with platform statistics and jobs waiting for review.
- **Users:** search, view details, suspend, activate or delete.
- **Companies:** verify, pause, activate or delete.
- **Jobs:** approve, reject (with a reason) or delete. The admin does not post jobs; companies do.
- **Courses:** add, edit, archive or delete courses and their lessons and images.
- Reports on users, companies, jobs and applications.

## Tech stack

| Part | Stack |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, NextAuth, TanStack Query, React Hook Form + Zod, Tailwind CSS 4, @react-pdf/renderer, Recharts |
| Backend | NestJS 12, MongoDB (Mongoose), JWT, class-validator, Vitest |
| Services | MongoDB Atlas, Cloudinary (images and CV PDFs), Gmail API (emails), Google Gemini (AI assistant) |
| Hosting | Vercel (frontend), Render (backend) |

## Project structure

```
codebridge-gaza/
├── frontend/   Next.js app: pages for developers, companies and the admin
├── backend/    NestJS REST API (see backend/README.md for every route)
└── postman/    Postman collection to try the API
```

## Run it locally

You need Node.js 20.9 or newer, and a MongoDB database (local or a free Atlas cluster).

**1. Backend** (http://localhost:5000)

```powershell
cd backend
npm install
copy .env.example .env     # then fill in .env
npm run start:dev
```

Every setting is explained in `backend/.env.example`. Without a Gemini key the AI assistant answers with a mock reply, so the app still runs.

**2. Frontend** (http://localhost:3001)

Create `frontend/.env.local`:

```
API=http://localhost:5000/
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=<any long random string>
```

Then:

```powershell
cd frontend
npm install
npm run dev
```

## Tests

```powershell
cd backend
npm test
```

## API

All routes, account types and the `Authorization: <ROLE> <token>` header are documented in [backend/README.md](backend/README.md). Import `postman/CodeBridge-Gaza.postman_collection.json` into Postman to try them.

## Team

| Name | GitHub |
|---|---|
| Nagham Almasri | [@Nagham-Almasri](https://github.com/Nagham-Almasri) |
| Aya Khader | [@Aya-Khader1](https://github.com/Aya-Khader1) |
| Raghad Alakhras | raghad-alakhras |
| Shahed Alaa | Shahed-Alaa |
<!-- TODO: add the fifth team member and the project supervisor -->
