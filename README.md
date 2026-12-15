# Chalchitra Hub

Chalchitra Hub is a movie discovery app with account registration, login, and a personal movie watchlist.

## Run locally

Requirements: Node.js, npm, and PostgreSQL.

1. Create `backend/.env` from `backend/.env.example` and set the PostgreSQL credentials and a private `JWT_SECRET`.
2. Start the API:

   ```sh
   cd backend
   npm install
   npm run dev
   ```

   On startup, the API creates the configured database (if the PostgreSQL account has permission) and the required tables.
3. In another terminal, create `frontend/.env` from `frontend/.env.example`, then start the frontend:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

The frontend runs at `http://127.0.0.1:3000`; the API runs at `http://127.0.0.1:8000`.

## Sprint 4 features

- Public movie discovery pages and protected account pages.
- Registration and login validation in the browser and API, password hashing, and cookie-based authentication.
- Watchlist CRUD: add films, view the list, edit film details, mark films watched, and remove entries.
- Role-based access: members can view and manage their own watchlist. Admins can view every member's watchlist; records remain scoped to their owner for edits and deletes.
- Consistent React page/component, API, Express route/controller, model, middleware, and utility folders.

### Roles

New registrations receive the `user` role. Promote a trusted account to admin through PostgreSQL after registration:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

Log out and log in again after changing a role so the session token reflects it. Admins can open `/watchlist` to see the full collection; `/api/watchlist/admin/all` is protected by the API's admin role check.

## Project structure

```text
backend/
  src/config/       Database setup
  src/controllers/  Request handlers
  src/middleware/   Authentication, validation, and errors
  src/models/       PostgreSQL queries and table definitions
  src/routes/       API route definitions
  src/utils/        Token, validation, and error helpers
frontend/
  src/api/          API client and feature requests
  src/components/   Shared UI, layout, auth, and landing sections
  src/context/      Authentication state
  src/pages/        Route-level screens
  src/routes/       Guest and protected route guards
  src/utils/        Form validation
```
