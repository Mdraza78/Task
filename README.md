# Student Management System

A simple Student Management System with authentication and CRUD operations, built with Next.js, Express, Prisma and PostgreSQL.

## Tech Stack

**Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Axios
**Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt

## Project Structure

```
student-management-system/
  backend/
    prisma/schema.prisma
    src/
      config/        # Prisma client
      controllers/    # Route handlers
      middleware/      # JWT auth middleware
      routes/
      index.ts
  frontend/
    app/
      login/
      register/
      dashboard/
      students/
    components/
    lib/
```

## Prerequisites

- Node.js 18+
- PostgreSQL running locally (or a hosted instance)

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your own values:

```
DATABASE_URL="postgresql://postgres:password@localhost:5432/sms_db?schema=public"
JWT_SECRET="change_this_to_a_long_random_string"
PORT=5000
```

Run the migration to create the tables:

```bash
npx prisma migrate dev --name init
```

Start the backend:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
```

`.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Environment Variables

**backend/.env**
| Variable | Description |
|---|---|
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| PORT | Port the API listens on (default 5000) |

**frontend/.env.local**
| Variable | Description |
|---|---|
| NEXT_PUBLIC_API_URL | Base URL of the backend API |

## Database Migration Steps

1. Make sure PostgreSQL is running and `DATABASE_URL` in `backend/.env` points to a valid database.
2. From `backend/`, run `npx prisma migrate dev --name init` to create the `User` and `Student` tables.
3. Run `npx prisma studio` any time to inspect data visually.

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

**POST /auth/register**
```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
Returns the created user (without password).

**POST /auth/login**
```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```
Returns `{ token, user }`. Send the token as `Authorization: Bearer <token>` on all student routes.

### Students
All routes below require the `Authorization: Bearer <token>` header.

| Method | Route | Description |
|---|---|---|
| GET | /students | List all students |
| GET | /students/:id | Get a single student |
| POST | /students | Create a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

**POST /students / PUT /students/:id body**
```json
{
  "fullName": "John Smith",
  "email": "john@example.com",
  "mobile": "9876543210",
  "gender": "male",
  "dob": "2001-05-14"
}
```

## Notes

- Passwords are hashed with bcrypt before being stored.
- JWT tokens expire after 7 days.
- The frontend stores the token in `localStorage` and attaches it to every API request via an Axios interceptor.
- All `/students` endpoints are protected by JWT middleware on the backend.
