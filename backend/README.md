# CodeBridge Gaza - Backend

REST API of the CodeBridge Gaza platform (graduation project, Al-Azhar University - Gaza): profiles and skills, CV, jobs and applications, learning courses, an AI career assistant, and the admin and company dashboards.

**Stack:** NestJS 12, MongoDB (Mongoose), JWT, class-validator, Cloudinary, Gmail API, Google Gemini.

## Run it

```powershell
cd backend
npm install
copy .env.example .env     # then fill in .env
npm run start:dev          # http://localhost:5000
```

`.env` is not committed. Every key is explained in `.env.example`. Without a Gemini key the AI assistant answers with a mock reply, so the app still runs.

| Command | What it does |
|---|---|
| `npm run start:dev` | run with auto reload |
| `npm run build` | compile to `dist/` |
| `npm test` | unit tests (no database needed) |
| `npm run lint` | lint |

## Accounts and requests

There are three account types: **USER**, **ADMIN** and **COMPANY**. Log in with `POST /auth/login`, then send the token on every request:

```
Authorization: <ROLE> <accessToken>      e.g.  Authorization: USER eyJhbGciOi...
```

A role that is not allowed on a route gets **403**; a missing or expired token gets **401**; a paused account is blocked on its next request.

## Modules

| Module | Routes | Who |
|---|---|---|
| Auth | `/auth` register, login, verify-email, forget/reset-password, resend-otp, me, change-password | everyone |
| Profile | `/profile/me`, `/profile/me/skills`, `/profile/me/photo` | USER, ADMIN |
| Profile (admin) | `/admin/users` list, majors, details, status (suspend/activate), delete | ADMIN |
| CV | `/cv/me` get, save, upload PDF | USER |
| Jobs | `/jobs` browse, `/jobs/recommended`, `/jobs/:id` | any account (recommended: USER) |
| Jobs (admin) | `/admin/jobs` search, review, approve, reject, delete (the admin does not add or edit jobs) | ADMIN |
| Application | `/application` apply, my applications; `/application/company/me` all applications of a company, accept/reject | USER / COMPANY |
| Company | `/company` sign up, profile, logo, `/company/dashboard`, **`/company/jobs`** post and manage jobs | COMPANY |
| Company (admin) | `/admin/companies` list, details, pause/activate, verify, delete | ADMIN |
| Courses | `/courses` browse, categories, recommended, enroll, progress | any account / USER |
| Courses (admin) | `/admin/courses` create, edit, archive, image, delete | ADMIN |
| AI assistant | `/ai-assistant/chat`, `/ai-assistant/conversations` | USER |
| Dashboard | `/admin/dashboard` statistics, trends, users by major, popular courses | ADMIN |

Admin routes of a feature live in that feature's module (`admin-jobs.controller.ts`, `admin-courses.controller.ts`, `admin-users.controller.ts`, `admin-companies.controller.ts`).

## How a job gets published

1. A company posts a job: `POST /company/jobs` (saved as **pending**).
2. An admin approves or rejects it: `PATCH /admin/jobs/:id/approve` or `/reject`.
3. Users see approved, open jobs and apply (they need a CV with a PDF first).
4. The company reviews applications and accepts or rejects them.

Editing a job sends it back to **pending**. The company gets an email when its job is approved or rejected, and the applicant gets one when the company accepts or rejects them (a failed email never undoes the decision).

## Security notes

- Login, register and the email-code routes allow **5 tries a minute per email** (`429` after that). The limit is per email, not per IP, because the website calls the API from Vercel's servers.
- A paused account (user or company) cannot log in and is blocked on its next request.

## One-time data fix

Id fields used to be saved as text in some cases (e.g. `application.applicant`). After deploying this version, run once against the real database:

```bash
node scripts/fix-object-ids.mjs          # report only
node scripts/fix-object-ids.mjs --apply  # convert
```

## API collection

`postman/CodeBridge-Gaza.postman_collection.json` has a request for every route. Run a **Login** request first: it saves the token into the collection variables for you.
