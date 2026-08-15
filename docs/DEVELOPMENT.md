# TaskFlow API — Development Guide

This document contains the commands and workflows used during local development of the TaskFlow API.

---

# Install dependencies

```bash
npm install
```

---

# Start development server

```bash
npm run dev
```

---

# Type checking

Run TypeScript validation without emitting files.

```bash
npm run typecheck
```

---

# Prisma

## Generate Prisma Client

Run after changing `prisma/schema.prisma` or after installing dependencies on a fresh checkout.

```bash
npx prisma generate
```

The generated client is written to:

```text
src/generated/prisma
```

The generated Prisma Client is ignored by Git and must not be committed.

---

## Create and apply a migration

```bash
npx prisma migrate dev --name <migration_name>
```

Example:

```bash
npx prisma migrate dev --name add_user_name
```

---

## Create a migration without applying it

Useful when the generated SQL needs to be adjusted manually.

```bash
npx prisma migrate dev --name <migration_name> --create-only
```

After editing the migration:

```bash
npx prisma migrate dev
```

---

## Seed database

```bash
npx tsx prisma/seed.ts
```

Expected output:

```text
Seed completed
```

---

## Open Prisma Studio

```bash
npx prisma studio
```

---

# Development Workflow

Typical workflow while implementing a feature:

1. Make the code changes.
2. Run TypeScript validation.

```bash
npm run typecheck
```

3. Test the affected endpoints using the `.http` files in WebStorm.
4. If the Prisma schema changed:
  - create/apply a migration;
  - regenerate the Prisma Client.
5. Commit only after everything works end-to-end.

---

# API Testing

Manual backend testing is performed using WebStorm HTTP Client.

Typical scenarios:

- User registration
- Login
- Logout
- Refresh session
- Current user
- Projects CRUD
- Boards CRUD
- Board details
- Columns CRUD
- Column reorder
- Tasks CRUD
- Task reorder
- Move task between columns

The frontend API contract is documented separately:

```text
docs/API.md
```

`docs/API.md` should always be treated as the source of truth for frontend integration.

---

# Local Frontend Integration

Typical local frontend origin:

```env
FRONTEND_ORIGIN=http://localhost:5173
```

Authentication uses HTTP-only cookies.

Every frontend request must include credentials.

Using Fetch:

```ts
fetch(url, {
  credentials: "include",
});
```

Using Axios:

```ts
axios.create({
  withCredentials: true,
});
```

---

# Troubleshooting

## Prisma Client not found

Regenerate the client:

```bash
npx prisma generate
```

---

## Cannot connect to the database

Verify that the database defined in `DATABASE_URL` is running.

---

## Prisma types are outdated

After changing the schema:

```bash
npx prisma generate
npm run typecheck
```

---

## Inspect database data

```bash
npx prisma studio
```

---

## Final check before committing

```bash
npm run typecheck
```
