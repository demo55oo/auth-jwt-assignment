# Auth JWT Assignment — Users CRUD (MVC)

Node.js + Express + MongoDB API with JWT authentication and role-based authorization. Separate assignment from the MongoDB library catalog and the Sequelize MVC product API.

Allowed packages only: `express`, `mongoose`, `bcrypt`, `jsonwebtoken`, `dotenv`, `nodemon`.

## Structure

```text
├── config/db.js
├── controllers/auth.controller.js
├── controllers/user.controller.js
├── middleware/auth.middleware.js
├── middleware/admin.middleware.js
├── middleware/selfOrAdmin.middleware.js
├── models/User.js
├── routes/auth.routes.js
├── routes/user.routes.js
├── index.js
└── .env.example
```

- **Model** — schema only (`name`, `email`, `password`, `role`, timestamps).
- **Controllers** — register, login, and user CRUD. No queries in routes.
- **Routes** — endpoints + middleware only.
- **Authentication** (`auth.middleware.js`) — who you are (Bearer JWT).
- **Authorization** (`admin.middleware.js`, `selfOrAdmin.middleware.js`) — what you may do.

The first registered user becomes `admin` so you can test delete. Later users are `role: user`.

## Install

```bash
cd auth-jwt-assignment
npm install
cp .env.example .env
```

Set `MONGODB_URI` and `JWT_SECRET` in `.env`. Do not commit `.env`.

```bash
npm run dev
```

## Routes

| Method | Route | Auth | Notes |
|--------|-------|------|--------|
| POST | `/api/auth/register` | no | `201`. Password is never returned |
| POST | `/api/auth/login` | no | `200` + JWT `{ id, role }` |
| GET | `/api/users` | JWT | List users without passwords |
| GET | `/api/users/:id` | JWT | `404` if missing |
| PUT | `/api/users/:id` | JWT + self or admin | Cannot edit another user unless admin |
| DELETE | `/api/users/:id` | JWT + admin | `403` for normal users |

## Status codes

`200` GET/PUT/DELETE, `201` register, `400` invalid input, `401` missing/invalid token or bad login, `403` not allowed, `404` not found, `500` server error.

## Example

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Mohamed\",\"email\":\"mohamed@example.com\",\"password\":\"123456\"}"

curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"mohamed@example.com\",\"password\":\"123456\"}"
```

Then call user routes with `Authorization: Bearer TOKEN`.
