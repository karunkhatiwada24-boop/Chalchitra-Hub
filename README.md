# Chalchitra Hub

Chalchitra Hub is a movie discovery app with member profiles, a film catalog, audience reviews, and personal watchlists.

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

## Sprint 5 features

- Members upload a profile picture when registering. Existing members without a picture are sent to the profile page after login. Admin pictures are optional.
- The catalog lets visitors search films, read audience reviews, and save films to their watchlist when signed in.
- Members can create, read, edit, and delete their own reviews. Admins can edit and delete reviews across the catalog.
- The admin studio provides film creation, listing, editing, deletion, and poster uploads.
- Responsive catalog, review, profile, and studio pages use an original screening-room illustration.
- Uploaded images are stored in PostgreSQL as data URLs. PNG, JPEG, and WebP files up to 2 MB are supported.

### API and Postman

Import `postman/Chalchitra-Sprint-5.postman_collection.json` into Postman. Start the API with PostgreSQL available, set the collection's `adminEmail` and `adminPassword` to an existing admin account, and run the requests in order with the cookie jar enabled. The collection creates a test member and removes its temporary film, review, and watchlist item. The test member remains in the database.

| Resource | Methods and paths |
| --- | --- |
| Account | POST /api/auth/register, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me, PATCH /api/auth/picture |
| Watchlist | GET /api/watchlist, POST /api/watchlist, PATCH /api/watchlist/:id, DELETE /api/watchlist/:id, GET /api/watchlist/admin/all |
| Films | GET /api/films, POST /api/films, PUT /api/films/:id, DELETE /api/films/:id |
| TMDB discovery | GET /api/discovery/movies |
| Reviews | GET /api/reviews/film/:filmId, POST /api/reviews/film/:filmId, PUT /api/reviews/:id, DELETE /api/reviews/:id |
| Service | GET /, GET /api/health |

Film writes require an admin account. Film deletion also removes its reviews. Review creation allows one review per member per film.

### Sprint submission

- GitHub repository: https://github.com/karunkhatiwada24-boop/Chalchitra-Hub
- Local sprint board: [Sprint 5 board](docs/sprint-5-board.md)
- Video Drive link: add the Sprint 5 recording link after uploading it and granting the required editor access in Drive. The existing Google Drive Link file contains an earlier link whose contents and permissions have not been verified.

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

## TMDB movie discovery

1. Create a TMDB account and request an API read access token from [TMDB API settings](https://www.themoviedb.org/settings/api).
2. Set `TMDB_READ_ACCESS_TOKEN` in your local `backend/.env` and restart the backend.
3. Open **Film catalog → Discover movies**, or choose a mood on the home page.

Discovery supports title search, popular and top-rated movies, mood filters, and pagination. Mood filters use TMDB genres as a starting point, so results are approximate. Signed-in members can save discovered movies to their watchlist. Community reviews remain available for films published in the local catalog.

The discovery endpoint is `GET /api/discovery/movies` with optional `query`, `mood`, `sort` (`popular` or `top-rated`), and `page` parameters. Title search takes precedence over mood and sort.

This product uses the TMDB API but is not endorsed or certified by TMDB. See the [TMDB documentation](https://developer.themoviedb.org/docs/getting-started).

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
