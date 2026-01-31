# Admission Management System (MERN)

A mid-level semester project: **Student** and **Admin** roles with JWT auth, course management, applications with document upload, and status/remarks.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Multer
- **Frontend:** React, React Router, Axios, Context API

## Features

### Student
- Register & login
- View available courses, create/update profile
- Apply for admission (select course, upload image/PDF)
- View application status (Pending / Approved / Rejected) and admin remarks

### Admin (pre-created)
- Login (admin@admission.com / admin123 after seed)
- Dashboard: total students, total applications, pending/approved/rejected counts
- Course management: add, edit, delete courses
- Application management: view all, approve/reject, add remarks
- View student details and uploaded documents

## Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Backend

```bash
cd backend
npm install
```

Create `.env` from `.env.example`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admission_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

Seed the admin user (run once):

```bash
npm run seed
```

Start server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`. Uploads are stored in `backend/uploads`.

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000` and proxies API to `http://localhost:5000` (see `frontend/package.json` proxy).

## API Overview

| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | /api/auth/register | Public | Student registration |
| POST | /api/auth/login | Public | Login (student/admin) |
| GET | /api/auth/me | Private | Current user |
| GET | /api/profile | Student | My profile |
| PUT | /api/profile | Student | Update profile |
| GET | /api/courses | Private | List courses |
| GET | /api/courses/:id | Private | Get course |
| POST | /api/courses | Admin | Add course |
| PUT | /api/courses/:id | Admin | Update course |
| DELETE | /api/courses/:id | Admin | Delete course |
| GET | /api/applications/my | Student | My applications |
| POST | /api/applications | Student | Apply (multipart) |
| GET | /api/applications | Admin | All applications |
| GET | /api/applications/:id | Private | Application detail |
| PUT | /api/applications/:id/status | Admin | Approve/Reject + remarks |
| GET | /api/admin/stats | Admin | Dashboard stats |

## Project Structure

```
backend/
  config/       db.js, multer.js
  controllers/  auth, course, profile, application
  middleware/   auth.js, errorHandler.js
  models/       User, StudentProfile, Course, Application
  routes/       auth, course, profile, application, admin
  scripts/      seedAdmin.js
  uploads/      (created at runtime)
  server.js

frontend/
  public/       index.html
  src/
    api/        api.js (axios)
    context/    AuthContext.js
    components/ StudentLayout, AdminLayout
    pages/      Login, Register, student/*, admin/*
    App.js, index.js, index.css
```

## Notes


- Document upload: images (jpg, png, gif, webp) and PDF, max 5 files, 5MB each.
- One application per student per course (duplicate prevented).
