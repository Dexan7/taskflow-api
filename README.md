# TaskFlow API

Backend API for **TaskFlow** — a Kanban-style project management application built with Node.js, Express, TypeScript, PostgreSQL, and Prisma.

The project provides authentication, project management, Kanban boards, columns, tasks, and drag & drop support through REST endpoints.

---

## Features

- User registration and authentication
- Cookie-based access & refresh sessions
- Project management
- Board management
- Column management
- Task management
- Drag & drop support
- Task movement between columns
- Zod request validation
- Ownership-based authorization
- PostgreSQL persistence with Prisma ORM

---

## Tech Stack

- Node.js
- TypeScript
- Express
- PostgreSQL
- Prisma ORM
- Zod
- bcryptjs

---

## Project Structure

```text
src/
├── config/
├── db/
├── generated/
├── middlewares/
├── modules/
│   ├── auth/
│   ├── projects/
│   ├── boards/
│   ├── columns/
│   └── tasks/
├── routes/
├── shared/
└── types/
```

Each module follows a simple layered architecture:

```text
controller
service
repository
schema
types
routes
```

---

## API Documentation

The complete REST API contract is available here:

```
docs/API.md
```

---

## Installation

Install dependencies

```bash
npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Run database migrations

```bash
npx prisma migrate dev
```

Seed the database

```bash
npx tsx prisma/seed.ts
```

Start development server

```bash
npm run dev
```

Type checking

```bash
npm run typecheck
```

---

## Environment Variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://...
FRONTEND_ORIGIN=http://localhost:5173
ACCESS_TOKEN_TTL=900
REFRESH_TOKEN_TTL=604800
```

---

## Authentication

Authentication uses HTTP-only cookies.

Frontend requests must include credentials:

```ts
fetch(url, {
  credentials: "include",
});
```

---

## Status

Current implementation includes:

- Authentication
- Projects
- Boards
- Columns
- Tasks
- Drag & Drop API
- Request validation
- Ownership checks

Future improvements may include:

- React frontend
- Optimistic updates
- Real-time collaboration
- Activity history
