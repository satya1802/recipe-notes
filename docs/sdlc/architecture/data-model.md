# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext unique | False | — | False |
| password_hash | text | False | — | False |
| email_verified | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | text | True | — | False |
| user_id | uuid | False | users.id | False |
| created_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### password_resets

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | text | True | — | False |
| user_id | uuid | False | users.id | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### recipes

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| title | text | False | — | False |
| ingredients | text | False | — | True |
| steps | text | False | — | True |
| notes | text | False | — | True |
| category | text | False | — | True |
| is_favourite | boolean | False | — | False |
| photo_key | text | False | — | True |
| created_at | timestamptz | False | — | False |
| updated_at | timestamptz | False | — | False |

### tags

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| name | text | False | — | False |

### recipe_tags

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| recipe_id | uuid | True | recipes.id | False |
| tag_id | uuid | True | tags.id | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | sessions | one-to-many |
| users | password_resets | one-to-many |
| users | recipes | one-to-many |
| users | tags | one-to-many |
| recipes | recipe_tags | one-to-many |
| tags | recipe_tags | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    citext_unique email
    text password_hash
    boolean email_verified
    timestamptz created_at
  }
  sessions {
    text token PK
    uuid user_id FK
    timestamptz created_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  password_resets {
    text token PK
    uuid user_id FK
    timestamptz expires_at
    timestamptz used_at
  }
  recipes {
    uuid id PK
    uuid user_id FK
    text title
    text ingredients
    text steps
    text notes
    text category
    boolean is_favourite
    text photo_key
    timestamptz created_at
    timestamptz updated_at
  }
  tags {
    uuid id PK
    uuid user_id FK
    text name
  }
  recipe_tags {
    uuid recipe_id PK,FK
    uuid tag_id PK,FK
  }
  users ||--o{ sessions : "one-to-many"
  users ||--o{ password_resets : "one-to-many"
  users ||--o{ recipes : "one-to-many"
  users ||--o{ tags : "one-to-many"
  recipes ||--o{ recipe_tags : "one-to-many"
  tags ||--o{ recipe_tags : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
