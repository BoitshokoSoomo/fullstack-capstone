# GiftLink Full-Stack Capstone

GiftLink connects people who want to give away household items with people who prefer to reuse, recycle, and find free essentials.

## Features

- Browse available gift listings.
- View item details and comments.
- Search by keyword, category, and location.
- Register and log in with JWT authentication.
- Update an authenticated user profile.
- Seed MongoDB with 16 starter gift documents.
- Run with Docker Compose or local Node/Vite commands.

## Tech Stack

- Backend: Node.js, Express, MongoDB, JWT, bcryptjs, natural
- Frontend: React, Vite
- DevOps: Docker, Docker Compose, GitHub Actions

## Local Setup

1. Install dependencies.

```bash
npm install
npm --prefix client install
```

2. Copy environment variables.

```bash
cp .env.example .env
```

3. Start MongoDB and seed the database.

```bash
npm run seed
```

4. Start the app.

```bash
npm run dev
```

The API runs on `http://localhost:5000` and the React app runs on `http://localhost:5173`.

## Docker

```bash
docker compose up --build
```

## Submission Files

Repository URL: `https://github.com/BoitshokoSoomo/fullstack-capstone.git`

- `user-story.md`
- `server/config/db.js`
- `server/routes/giftRoutes.js`
- `server/routes/searchRoutes.js`
- `server/app.js`
- `server/index.js`
- `client/src/pages/RegisterPage.js`
- `client/src/pages/LoginPage.js`
- `server/routes/authRoutes.js`
- `artifacts/inserted_items`
- `artifacts/mainpage`
- `artifacts/register`
- `artifacts/login`
- `artifacts/item_detail`
- `artifacts/search_item`
- `artifacts/CI_CD.md`
- `artifacts/submission-checklist.md`
