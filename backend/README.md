# Todo App Backend

Simple, clean backend for testing. Perfect for QA interview demonstration.

## Features

- ✅ User registration & login
- ✅ Create/Read/Update/Delete tasks
- ✅ Input validation
- ✅ Error handling (422, 401, 404)

## Quick Start

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Test Ready

This backend is specifically designed for Playwright E2E testing:
- Clean error messages
- Consistent status codes
- Clear validation rules
- No authentication needed for demo
