# NoteSpace – Personal Notes Management System
A multi-page Node.js/Express notes application for an individual DevOps CI/CD project.

## Pages
- Login and registration
- Dashboard with notes summary and recent notes
- My Notes: create, view, edit and delete
- Profile

## Run locally
Requires Node.js 20+.
```bash
npm install
npm test
npm start
```
Open http://localhost:3000/login.html and register an account.

## Environment variables
`PORT`, `SESSION_SECRET`, `NODE_ENV`, `NOTES_FILE`, `USERS_FILE`. Set a strong random `SESSION_SECRET` for deployment and use HTTPS in production.

## API
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/auth/me`, `POST /api/auth/logout`
- `GET /api/dashboard/summary`
- `GET|POST /api/notes`, `PUT|DELETE /api/notes/:id`
- `GET /health`, `GET /metrics`

## Demo limitations
For classroom use: Express's default in-memory session store is not suitable for production or multi-replica deployments. JSON files and Kubernetes `emptyDir` are not durable production storage. A production system needs a database, persistent storage, shared session store, HTTPS, CSRF protection and rate limiting.
