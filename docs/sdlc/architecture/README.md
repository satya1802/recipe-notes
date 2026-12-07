# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

_2026-12-07_

Recipe notes is a lightweight, single-user recipe manager built on an approved stack: React 19 SPA, FastAPI 0.115 API, PostgreSQL 16, Meilisearch, S3 photo storage and SendGrid email. Scope is modest (hundreds to low-thousands of recipes per user, low concurrency); URL import and meal planning are explicitly out of scope.

Version 1, status approved. Each home cook signs up with email/password (bcrypt hashes only) and signs in via a server-side opaque session token returned in the login body and sent as Authorization: Bearer. Each user keeps a strictly private collection of recipes with ingredients, steps, notes, tags/category, a favourite flag, and one optional photo. Every recipe read, search and filter is scoped to the signed-in owner. Photos live in Amazon S3 (approved), transactional email (verification, password reset) goes through SendGrid (approved).

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-SEARCH, ARCH-COMP-STORAGE, ARCH-COMP-EMAIL

### ARCH-COMP-WEB · approved · source: architecture:component:web

_2026-12-07_

Recipe Web SPA is the responsive React 19 client handling sign-in, recipe editing, list/read views, filtering and search-as-you-type.

Responsive React app for sign-in, recipe editor, list/read views, tag and favourite filtering, and search-as-you-type. Stores the opaque session token client-side and sends it as Authorization: Bearer on every API call. Reflows cleanly across phone, tablet and desktop.

**Related:** ARCH-TECH-FRONTEND

### ARCH-COMP-API · approved · source: architecture:component:api

_2026-12-07_

Recipe API is the FastAPI 0.115 service handling authentication/sessions, recipe CRUD, tag/favourite management, photo upload orchestration and search/filter.

Enforces per-owner privacy on every read and write. Keeps Meilisearch indexes in sync with PostgreSQL on every recipe create/update/delete.

**Related:** ARCH-TECH-BACKEND

### ARCH-COMP-DB · approved · source: architecture:component:db

_2026-12-07_

Recipe Database is the PostgreSQL 16 relational store of record for users, sessions, password-reset tokens, recipes, tags and recipe-tag links.

Enforces ownership via user_id foreign keys across the relevant tables.

**Related:** ARCH-TECH-DB, ARCH-DATA-MODEL

### ARCH-COMP-SEARCH · approved · source: architecture:component:search

_2026-12-07_

Search Engine (Meilisearch v1.10.3) provides typo-tolerant full-text search over each user's recipes.

Searches by title, ingredients, steps, notes and tags, with filtering by tag/category and favourite status, always scoped to the owner.

**Related:** ARCH-FLOW-SEARCH

### ARCH-COMP-STORAGE · approved · source: architecture:component:object_storage

_2026-12-07_

Photo Object Storage (Amazon S3) durably stores optional recipe photo files outside the database.

Serves photos to phone and desktop clients. Approved as the storage backend for recipe photos.

**Related:** ARCH-FLOW-PHOTO

### ARCH-COMP-EMAIL · approved · source: architecture:component:email

_2026-12-07_

Transactional Email (SendGrid) delivers account verification and password-reset emails.

Approved external SaaS used for the two transactional email flows triggered by the API: signup verification and password-reset requests.

**Related:** ARCH-FLOW-AUTH

### ARCH-FLOW-AUTH · approved · source: architecture:critical_path:signup_signin_sessions

_2026-12-07_

Sign up and sign in with sessions: visitors register with email/password and authenticate via server-issued opaque session tokens.

A visitor signs up with email and password; the password is hashed with bcrypt and stored, a verification email is queued via SendGrid, and a server-side session is created with its opaque token returned in the login/sign-up response body. Login validates credentials with a single non-revealing error (to avoid disclosing which part was wrong) and issues a session that expires after inactivity. Logout revokes the token.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL

### ARCH-FLOW-RECIPE-EDIT · approved · source: architecture:critical_path:create_edit_recipe_and_index

_2026-12-07_

Create or edit a recipe and index it: owner changes are validated, persisted, and immediately made searchable.

A signed-in owner creates or edits a recipe. The API validates the title is present, persists the recipe and its tags in PostgreSQL scoped to the owner, then upserts the searchable document into Meilisearch so new content is immediately findable.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-SEARCH

### ARCH-FLOW-SEARCH · approved · source: architecture:critical_path:search_and_filter_own_recipes

_2026-12-07_

Search and filter own recipes: keyword search plus tag/category and favourites-only filters, always scoped to the signed-in owner.

A signed-in owner types a keyword and optionally selects a tag/category or favourites-only. The API queries Meilisearch with a filter pinned to the owner's user_id so only the owner's matching recipes return. Clearing the search term falls back to the full owner list served from PostgreSQL.

**Related:** ARCH-COMP-API, ARCH-COMP-SEARCH, ARCH-COMP-DB

### ARCH-FLOW-PHOTO · approved · source: architecture:critical_path:upload_and_attach_photo

_2026-12-07_

Upload and attach a recipe photo: one optional photo per recipe, stored in S3 and referenced by key.

An owner uploads one optional photo while creating or editing a recipe. The API validates format and size, stores the file in S3 under an owner/recipe key, saves the key on the recipe, and serves the photo back on the read view. Removing the photo clears the key and leaves the recipe valid without one.

**Related:** ARCH-COMP-API, ARCH-COMP-STORAGE, ARCH-COMP-DB

### ARCH-DATA-MODEL · approved · source: architecture:entities

_2026-12-07_

The PostgreSQL schema covers users, sessions, password resets, recipes, tags and recipe-tag links, all scoped per owner.

users: id, email, password_hash, email_verified, created_at. sessions: token, user_id, created_at, expires_at, revoked_at. password_resets: token, user_id, expires_at, used_at. recipes: id, user_id, title, ingredients, steps, notes, category, is_favourite, photo_key, created_at, updated_at. tags: id, user_id, name. recipe_tags: recipe_id, tag_id (join table linking recipes to tags).

**Related:** ARCH-COMP-DB

### ARCH-API-ENDPOINTS · approved · source: architecture:endpoints

_2026-12-07_

The FastAPI service exposes auth, recipe CRUD, photo and tag endpoints, each enforcing per-owner access.

POST /auth/signup - create account, hash password, start session, send verification email; rejects already-registered email and invalid email/password. POST /auth/login - authenticate and issue session token in body; wrong credentials return a single non-revealing error. POST /auth/logout - revoke current session. POST /auth/password-reset/request - send reset email if address exists; always responds identically to avoid disclosure. POST /auth/password-reset/confirm - set new password using a valid reset token. GET /recipes - list/search owner's recipes with q keyword, tag, category and favourite filters combined; returns title and favourite status at minimum; empty collection yields empty list for empty-state message. POST /recipes - create a recipe owned by the signed-in user, title required, indexes for search. GET /recipes/{id} - read one owned recipe (title, ingredients, steps, notes, photo, tags/category, favourite status); denies access to another account's recipe. PUT /recipes/{id} - update any field of an owned recipe, title required, re-indexes for search. DELETE /recipes/{id} - delete an owned recipe after client confirmation; removes from list and search index. POST /recipes/{id}/photo - upload one optional photo (multipart) for an owned recipe; validates format and size cap, stores in object storage. DELETE /recipes/{id}/photo - remove photo from an owned recipe, leaving it valid without one. GET /tags - list the signed-in owner's tags and categories for filter controls.

**Related:** ARCH-COMP-API, ARCH-FLOW-AUTH, ARCH-FLOW-RECIPE-EDIT, ARCH-FLOW-SEARCH, ARCH-FLOW-PHOTO

### ARCH-DEPLOYMENT · approved · source: architecture:deployment_nodes

_2026-12-07_

Deployment topology spans Firebase Hosting, a single Compute Engine VM, Cloud SQL, Artifact Registry, Secret Manager, and two external SaaS services.

Recipe Web SPA: Firebase Hosting, static React 19 build. Recipe API + Search VM: Compute Engine VM running Docker containers for the FastAPI 0.115 (uvicorn) service and Meilisearch v1.10.3. Recipe Database: Cloud SQL for PostgreSQL 16. Container Images: Artifact Registry (Docker image registry). Secrets & Settings: Secret Manager (managed secrets). Photo Object Storage: Amazon S3 (managed object storage, external SaaS). Transactional Email: SendGrid (managed email, external SaaS).

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-SEARCH, ARCH-COMP-STORAGE, ARCH-COMP-EMAIL, ARCH-TECH-CLOUD

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decision:frontend

_2026-12-07_

Frontend stack decision: React 19, approved over Vue and Svelte alternatives.

Built as a Vite SPA on Firebase Hosting serving a responsive recipe editor and search-as-you-type. Reads the API base URL from VITE_API_BASE_URL and sends the opaque session token as a Bearer header since it runs on a different origin from the API.

**Related:** ARCH-COMP-WEB

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decision:backend

_2026-12-07_

Backend stack decision: FastAPI 0.115, approved over Flask and Django alternatives.

Handles sign-in, recipe CRUD, photo orchestration and search pass-through with little ceremony; pairs naturally with PostgreSQL via SQLAlchemy and keeps a low-traffic app cheap to run in one container on a Compute Engine VM.

**Related:** ARCH-COMP-API

### ARCH-TECH-DB · approved · source: architecture:technology_decision:database

_2026-12-07_

Database stack decision: PostgreSQL 16, approved over MySQL and SQLite alternatives.

Source of truth for users, sessions, recipes, tags and favourites, enforcing per-owner privacy with user_id foreign keys; comfortably holds hundreds to low-thousands of recipes per user on Cloud SQL for PostgreSQL.

**Related:** ARCH-COMP-DB

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decision:cloud

_2026-12-07_

Cloud platform decision: Google Cloud, approved over Azure and on-prem alternatives.

The app container and Meilisearch run on Compute Engine, PostgreSQL on Cloud SQL, the SPA on Firebase Hosting, images in Artifact Registry, and secrets in Secret Manager, deployed from GitHub via Workload Identity Federation.

**Related:** ARCH-DEPLOYMENT
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Recipe Web SPA | React 19 | Responsive React app for sign-in, recipe editor, list/read views, tag and favourite filtering and search-as-you-type. Stores the opaque session token and sends it as Authorization: Bearer on every API call. Reflows cleanly across phone, tablet and desktop. | api |
| api | Recipe API | FastAPI 0.115 | FastAPI service handling authentication and sessions, recipe CRUD, tag/category and favourite management, photo upload orchestration, and search/filter. Enforces per-owner privacy on every read and write and keeps Meilisearch indexes in sync with PostgreSQL. | db, search, object_storage, email |
| db | Recipe Database | PostgreSQL 16 | Relational store of record for users, sessions, password-reset tokens, recipes, tags and recipe-tag links; enforces ownership via user_id foreign keys. | — |
| search | Search Engine | Meilisearch v1.10.3 | Typo-tolerant full-text search over each user's recipes by title, ingredients, steps, notes and tags, with filtering by tag/category and favourite status scoped to the owner. | — |
| object_storage | Photo Object Storage | Amazon S3 | Durable storage of optional recipe photo files outside the database, serving them to phone and desktop. | — |
| email | Transactional Email | SendGrid | Delivers account verification and password-reset emails. | — |

```mermaid
graph TD
  c_web["Recipe Web SPA"]
  c_api["Recipe API"]
  c_db["Recipe Database"]
  c_search["Search Engine"]
  c_object_storage["Photo Object Storage"]
  c_email["Transactional Email"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_search
  c_api --> c_object_storage
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Sign up and sign in with sessions

A visitor signs up with email and password; the password is hashed with bcrypt and stored, a verification email is queued via SendGrid, a server-side session is created and its opaque token is returned in the login/sign-up response body. Login validates credentials with a single non-revealing error and issues a session that expires after inactivity; logout revokes the token.

- **Components:** web, api, db, email
- **Modules:** auth_router, auth_service, session_repo, user_repo, password_hasher, email_client
- **Key functions:** signup(email, password), login(email, password), logout(token), create_session(user_id), validate_session(token), hash_password(password), verify_password(password, hash)

```mermaid
sequenceDiagram
  participant U as Web SPA
  participant A as API
  participant D as PostgreSQL
  participant E as SendGrid
  U->>A: POST /auth/signup email, password
  A->>D: check email exists
  A->>A: hash_password
  A->>D: insert user and session
  A->>E: send verification email
  A-->>U: 201 session_token in body
  U->>U: store token, send Bearer on next calls
  U->>A: POST /auth/login email, password
  A->>D: load user by email
  A->>A: verify_password
  A->>D: insert session
  A-->>U: 200 session_token in body
```

### Create or edit a recipe and index it

A signed-in owner creates or edits a recipe. The API validates the title is present, persists the recipe and its tags in PostgreSQL scoped to the owner, then upserts the searchable document into Meilisearch so new content is immediately findable.

- **Components:** web, api, db, search
- **Modules:** recipe_router, recipe_service, recipe_repo, tag_repo, search_indexer, auth_dependency
- **Key functions:** create_recipe(user_id, payload), update_recipe(user_id, recipe_id, payload), require_title(payload), upsert_tags(user_id, names), index_recipe(user_id, recipe)

```mermaid
sequenceDiagram
  participant U as Web SPA
  participant A as API
  participant D as PostgreSQL
  participant S as Meilisearch
  U->>A: POST /recipes Bearer token, payload
  A->>A: validate session and title
  A->>D: insert recipe for user_id
  A->>D: upsert tags and links
  A->>S: index document with owner filter
  A-->>U: 201 recipe
```

### Search and filter own recipes

A signed-in owner types a keyword and optionally selects a tag/category or favourites-only. The API queries Meilisearch with a filter pinned to the owner's user_id so only the owner's matching recipes return; clearing the term falls back to the full owner list from PostgreSQL.

- **Components:** web, api, search, db
- **Modules:** recipe_router, search_service, auth_dependency
- **Key functions:** search_recipes(user_id, q, tag, favourite_only), list_recipes(user_id, tag, favourite_only), build_owner_filter(user_id)

```mermaid
sequenceDiagram
  participant U as Web SPA
  participant A as API
  participant S as Meilisearch
  U->>A: GET /recipes q=soup tag=dinner Bearer token
  A->>A: validate session
  A->>S: search soup filter user_id and tag
  S-->>A: matching recipe ids
  A-->>U: 200 results or no-results
```

### Upload and attach a recipe photo

An owner uploads one optional photo while creating or editing a recipe. The API validates format and size, stores the file in S3 under an owner/recipe key, saves the key on the recipe, and serves the photo back on the read view. Removing the photo clears the key and leaves the recipe valid.

- **Components:** web, api, object_storage, db
- **Modules:** recipe_router, photo_service, s3_client, image_validator, recipe_repo
- **Key functions:** validate_image(file), upload_photo(user_id, recipe_id, file), remove_photo(user_id, recipe_id), put_object(key, bytes)

```mermaid
sequenceDiagram
  participant U as Web SPA
  participant A as API
  participant O as Amazon S3
  participant D as PostgreSQL
  U->>A: POST /recipes/id/photo multipart Bearer token
  A->>A: validate format and size
  A->>O: put object owner key
  A->>D: save photo_key on recipe
  A-->>U: 200 photo_url
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Recipe Web SPA | Firebase Hosting | Static React 19 build | CDN-served static assets | dev |
| Recipe API + Search VM | Compute Engine VM | Docker: FastAPI 0.115 (uvicorn) container and Meilisearch v1.10.3 container | single small VM (low concurrency) | dev |
| Recipe Database | Cloud SQL for PostgreSQL 16 | PostgreSQL 16 | single instance, automated backups | dev |
| Container Images | Artifact Registry | Docker image registry | n/a | dev |
| Secrets & Settings | Secret Manager | managed secrets | n/a | dev |
| Photo Object Storage | Amazon S3 | managed object storage (external saas) | managed | dev |
| Transactional Email | SendGrid | managed email (external saas) | managed | dev |

| Source | Target | Protocol |
|---|---|---|
| Recipe Web SPA | Recipe API + Search VM | HTTPS (Authorization: Bearer) |
| Recipe API + Search VM | Recipe Database | PostgreSQL/TLS |
| Recipe API + Search VM | Photo Object Storage | HTTPS (S3 API) |
| Recipe API + Search VM | Transactional Email | HTTPS (SendGrid API) |
| Recipe API + Search VM | Secrets & Settings | HTTPS |

```mermaid
graph LR
  n_Recipe_Web_SPA["Recipe Web SPA<br/>Firebase Hosting"]
  n_Recipe_API___Search_VM["Recipe API + Search VM<br/>Compute Engine VM"]
  n_Recipe_Database["Recipe Database<br/>Cloud SQL for PostgreSQL 16"]
  n_Container_Images["Container Images<br/>Artifact Registry"]
  n_Secrets___Settings["Secrets & Settings<br/>Secret Manager"]
  n_Photo_Object_Storage["Photo Object Storage<br/>Amazon S3"]
  n_Transactional_Email["Transactional Email<br/>SendGrid"]
  n_Recipe_Web_SPA -->|"HTTPS (Authorization: Bearer)"| n_Recipe_API___Search_VM
  n_Recipe_API___Search_VM -->|"PostgreSQL/TLS"| n_Recipe_Database
  n_Recipe_API___Search_VM -->|"HTTPS (S3 API)"| n_Photo_Object_Storage
  n_Recipe_API___Search_VM -->|"HTTPS (SendGrid API)"| n_Transactional_Email
  n_Recipe_API___Search_VM -->|"HTTPS"| n_Secrets___Settings
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | Google Cloud | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
