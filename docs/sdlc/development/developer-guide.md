# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `58a0e5d` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
Recipe notes is a generated full-stack application consisting of two independently run pieces in one repository: a FastAPI backend (Python 3.12, SQLAlchemy, Alembic, Postgres-ready) and a Vite + React 19 single-page frontend. The frontend represents an approved, reviewed app design and currently runs against seeded sample data rather than live API calls. The backend has no approved architecture yet beyond its health check and a bearer-token auth stub (login/me), so every other route is a typed placeholder (StubResponse) scaffolded from an API spec, returning camelCase JSON via a shared ApiModel base. The two apps are meant to be wired together next, using the generated OpenAPI-derived client in the frontend.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Vite 6 / React 19 / npm scripts)
- Python 3.12
- pip
- PostgreSQL 16 (required for backend pytest and the approved stack; SQLite is used by default for local dev)
- Docker and Docker Compose (for local Postgres + Meilisearch via docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. Copy .env.example to .env and fill in values as needed.
3. cd frontend && npm install
4. cd backend && pip install -r requirements.txt
5. (Optional) From the repo root, run docker-compose up -d to start Postgres and Meilisearch locally.
6. Start the backend: cd backend && uvicorn app.main:app --reload (defaults to a local SQLite file, app.db, if DATABASE_URL is not set).
7. Start the frontend: cd frontend && npm run dev
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite dev server for the React SPA (run from frontend/). |
| frontend build | `npm run build` | Bundles the frontend app with Vite; does not typecheck. |
| frontend preview | `npm run preview` | Serves the built frontend bundle locally. |
| backend dev | `uvicorn app.main:app --reload` | Runs the FastAPI backend with auto-reload (run from backend/); applies Alembic migrations and seeds users on startup. |
| compose up | `docker-compose up -d` | Starts local Postgres 16 and Meilisearch containers defined in docker-compose.yml. |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI schema and regenerates the frontend's typed API client (src/api/schema.ts) from it. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend/` | FastAPI service: app code, Alembic migrations, tests, Dockerfile, requirements. |
| `backend/app/` | Application package: main entrypoint, database setup, SQLAlchemy models, Pydantic schemas, auth, routers, seeding, services. |
| `backend/alembic/` | Alembic migration environment and versioned migration scripts; the app runs these on startup to build the schema. |
| `backend/scripts/` | Utility scripts: export_openapi.py (dumps OpenAPI spec) and smoke.py. |
| `backend/tests/` | Pytest suite, split into unit/ and integration/ tests. |
| `frontend/` | Vite + React 19 SPA representing the approved app design, currently running on seeded sample data. |
| `frontend/src/` | App source: API client (api/), reusable UI blocks (blocks/), shared libs (lib/), entrypoint (main.tsx). |
| `frontend/e2e/` | Playwright end-to-end specs and support fixtures (e.g. admin.ts). |
| `.devcontainer/` | Devcontainer configuration for a consistent development environment. |
| `.quorq/` | Platform metadata (handoff.json) used by the Quorq AI SDLC platform; not application code. |
| `docker-compose.yml` | Local Postgres and Meilisearch services for development/testing. |
| `README.md / TESTING.md` | Top-level run instructions and the testing/reporting conventions the platform relies on. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- All Pydantic request/response models extend a shared ApiModel base (app/api_model.py), producing camelCase JSON.
- Routers are organized one per architecture component that owns endpoints (backend/app/routers/).
- Unimplemented generated routes return a typed StubResponse placeholder instead of raising, keeping the service startable and its OpenAPI document complete.
- Database schema is managed exclusively through Alembic migrations (backend/alembic/versions/), never via SQLAlchemy create_all.
- SQLAlchemy models use typed Mapped/mapped_column declarations against a shared DeclarativeBase (app/database.py).
- Backend tests are split into tests/unit/ and tests/integration/, each run writing JUnit XML to reports/junit/.
- Frontend tests (Vitest) are colocated with the components they cover and also write JUnit XML output.
- The frontend's API calls go only through the generated client (src/api/client.ts, regenerated via npm run gen:api) rather than raw fetch.
- Session auth token is stored in localStorage and sent as a bearer token, layered ahead of a shared project-id bearer (src/lib/api.ts).
- CORS allowed origins are configurable via the ALLOWED_ORIGINS env var, defaulting to the local Vite dev server origins.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend tests | `pytest` | Runs the backend unit and integration suite (requires PostgreSQL; see TESTING.md). Writes a JUnit report to reports/junit/pytest.xml. |
| backend lint | `ruff check .` | Lints the backend Python code. |
| backend format | `ruff format .` | Formats the backend Python code. |
| frontend unit tests | `npm run test` | Runs Vitest component tests under src/, with coverage reported as json-summary. |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/; boots the backend and a built frontend locally unless E2E_BASE_URL is set. |
| install e2e browsers | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs before running e2e tests. |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app; kept green as a development gate. |
| frontend typecheck | `npm run typecheck` | Runs tsc --noEmit; not enforced by the build but worth keeping clean. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Backend pytest fails or cannot connect to a database. | pytest requires PostgreSQL rather than the default SQLite; start it with docker-compose up -d and consult TESTING.md for the expected connection settings. |
| Frontend calls to the backend are blocked by CORS in the browser. | Set ALLOWED_ORIGINS (comma-separated) on the backend to include the frontend's origin; it defaults to the local Vite dev server origins only. |
| Backend fails to start with an error about alembic.ini being missing. | Ensure alembic.ini and the alembic/ directory are present beside backend/app/ (the Dockerfile copies both); the app runs migrations on startup and cannot prepare the database without them. |
| npm run build succeeds but npm run typecheck fails. | The build does not typecheck; run npm run typecheck separately and fix the reported tsc errors before relying on strict type safety. |
| Playwright e2e tests fail to launch a browser. | Run npm run test:e2e:install once to fetch the Chromium binary before running npm run test:e2e. |
<!-- sdlc:auto:end troubleshooting -->
