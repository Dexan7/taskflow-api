# TaskFlow API

Backend API for TaskFlow — a Kanban application built with Node.js, Express and TypeScript.

> ⚠️ The project is under active development.

---

## Tech Stack

- Node.js
- Express
- TypeScript

---

## Project Structure

```text
src
├── config
├── middlewares
├── modules
│   └── auth
│       ├── controller.ts
│       ├── middleware.ts
│       ├── repository.ts
│       ├── routes.ts
│       ├── service.ts
│       ├── config.ts
│       └── types.ts
├── routes
├── types
├── app.ts
└── index.ts
```

---

## Architecture

Each feature is organized as a separate module.

```text
HTTP Request
      │
      ▼
Routes
      │
      ▼
Controller
      │
      ▼
Service
      │
      ▼
Repository
      │
      ▼
Storage
```

### Responsibilities

| Layer | Responsibility |
|--------|----------------|
| Routes | Maps endpoints to controllers |
| Controller | Handles HTTP requests and responses |
| Service | Contains business logic |
| Repository | Works with data storage |
| Storage | Database / Redis / In-memory storage |

---

## Getting Started

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build

```bash
npm run build
```

Start production build

```bash
npm start
```

Type checking

```bash
npm run typecheck
```

---

## HTTP Client

API requests are stored in the `http/` directory.

```text
http/
├── auth.http
├── projects.http
├── boards.http
└── tasks.http
```

These files can be executed directly from JetBrains IDEs using the built-in HTTP Client.

---

## Current Features

- Health check
- Authentication
  - Login
  - Current user
  - Refresh session
  - Logout

---

## Roadmap

- Projects
- Boards
- Tasks
- Comments
- PostgreSQL
- Redis
- Docker
- Tests
- CI/CD
