# TaskFlow API

Base URL

```text
http://localhost:3001/api
```

All authenticated requests require HTTP-only cookies.

Frontend must send:

```ts
credentials: "include"
```

---

# Authentication

## Register

```http
POST /auth/register
```

### Body

```json
{
  "name": "Dmytro",
  "email": "demo@example.com",
  "password": "password123"
}
```

Response

```http
201 Created
```

Errors

```
400 Validation Error
409 Email already exists
```

---

## Login

```http
POST /auth/login
```

```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

Response

```http
200 OK
```

Sets:

- Access Cookie
- Refresh Cookie

Errors

```
400 Validation Error
401 Invalid credentials
```

---

## Current User

```http
GET /auth/me
```

Response

```http
200 OK
```

---

## Refresh Session

```http
POST /auth/refresh
```

Response

```http
204 No Content
```

---

## Logout

```http
POST /auth/logout
```

Response

```http
204 No Content
```

---

# Projects

## Get Projects

```http
GET /projects
```

---

## Create Project

```http
POST /projects
```

```json
{
  "name": "TaskFlow",
  "description": "Kanban project"
}
```

---

## Update Project

```http
PATCH /projects/:projectId
```

```json
{
  "name": "New name",
  "description": "Updated description"
}
```

---

## Delete Project

```http
DELETE /projects/:projectId
```

Response

```http
204 No Content
```

---

# Boards

## Get Project Boards

```http
GET /projects/:projectId/boards
```

---

## Get Board Details

```http
GET /boards/:boardId
```

Returns

- board
- columns
- tasks

Columns and tasks are already sorted by `order`.

---

## Create Board

```http
POST /projects/:projectId/boards
```

```json
{
  "name": "Development"
}
```

---

## Update Board

```http
PATCH /boards/:boardId
```

```json
{
  "name": "Main Board"
}
```

---

## Delete Board

```http
DELETE /boards/:boardId
```

Response

```http
204 No Content
```

---

# Columns

## Get Columns

```http
GET /boards/:boardId/columns
```

---

## Create Column

```http
POST /boards/:boardId/columns
```

```json
{
  "name": "To Do"
}
```

---

## Update Column

```http
PATCH /columns/:columnId
```

```json
{
  "name": "In Progress"
}
```

---

## Delete Column

```http
DELETE /columns/:columnId
```

Response

```http
204 No Content
```

---

## Reorder Columns

```http
PATCH /columns/reorder
```

Body

```json
{
  "columns": [
    {
      "id": "column-1",
      "order": 0
    },
    {
      "id": "column-2",
      "order": 1
    }
  ]
}
```

Response

```http
204 No Content
```

---

# Tasks

## Get Tasks

```http
GET /columns/:columnId/tasks
```

---

## Create Task

```http
POST /columns/:columnId/tasks
```

```json
{
  "title": "Implement authentication",
  "description": "Add refresh sessions"
}
```

---

## Update Task

```http
PATCH /tasks/:taskId
```

```json
{
  "title": "Updated title",
  "description": "Updated description"
}
```

---

## Delete Task

```http
DELETE /tasks/:taskId
```

Response

```http
204 No Content
```

---

## Reorder / Move Tasks

```http
PATCH /tasks/reorder
```

Body

```json
{
  "tasks": [
    {
      "id": "task-1",
      "columnId": "column-1",
      "order": 0
    },
    {
      "id": "task-2",
      "columnId": "column-2",
      "order": 0
    }
  ]
}
```

Changing `columnId` moves a task to another column.

Response

```http
204 No Content
```

---

# Common Responses

## Validation Error

```http
400 Bad Request
```

```json
{
  "errors": {
    "formErrors": [],
    "fieldErrors": {}
  }
}
```

---

## Unauthorized

```http
401 Unauthorized
```

---

## Forbidden

```http
403 Forbidden
```

---

## Not Found

```http
404 Not Found
```

---

## Conflict

```http
409 Conflict
```

---

## Internal Server Error

```http
500 Internal Server Error
```
