# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Email/password sign-up and login giving each home cook a private account, with hashed password storage and session expiry.

Scope: email/password is the only authentication method this version; no sharing, collaboration, or social sign-in; product is free with no billing involved in account creation. Stories: US-001, US-002, US-003.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Manual create, edit, delete and read of recipes holding a title, ingredients, steps, free-text notes, plus organising metadata and photo from other epics.

Assumption: all recipe content is entered and edited manually; automatic import from web URLs is out of scope for this version. Stories: US-004, US-005, US-006, US-007.

**Related:** US-004, US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Users can attach an optional photo to a recipe.

Assumption: each recipe may have one optional photo, uploaded manually and stored via standard cloud object storage. Story: US-008.

**Related:** US-008

### EPIC-004 · approved · source: planning:EPIC-004

Organising recipes via manually-applied tags/categories and a favourite flag so recipes are easy to find.

Assumption: tags/categories and the favourite flag are set manually by the owner. Stories: US-009, US-010.

**Related:** US-009, US-010

### EPIC-005 · approved · source: planning:EPIC-005

Browsing the personal recipe list and finding recipes fast via keyword search and filtering by tag/category and favourite status.

Assumption: modest scale (hundreds to low-thousands of recipes per user), no hard performance constraint; search operates only over the signed-in user's own recipes. Stories: US-011, US-012, US-013.

**Related:** US-011, US-012, US-013

### EPIC-006 · approved · source: planning:EPIC-006

Delivered as a responsive web application usable on phone, tablet and desktop so a user can refer to a recipe while cooking.

Assumption: this is a responsive web app with no native mobile app. Story: US-014.

**Related:** US-014

### SPRINT-1 · approved · source: plan:Sprint 1

First sprint of a 5-sprint, version-1 plan (capacity 20) focused on account setup and initial recipe creation.

Goal: accounts (sign-up, login/logout) and the ability to create a recipe. Includes story points: US-001 (5, backend-agent), US-002 (5, backend-agent), US-004 (8, backend-agent) with tasks US-004-T1 add recipes table migration, US-004-T2 implement POST /recipes endpoint (backend-agent), US-004-T3 build recipe creation form (frontend-agent).

**Related:** EPIC-001, US-001, US-002, US-004

### SPRINT-2 · approved · source: plan:Sprint 2

Second sprint (capacity 20) completing recipe CRUD and enforcing per-account privacy.

Goal: complete recipe CRUD (edit, delete, read) and enforce per-account privacy. Story points: US-003 (5, security-agent), US-005 (5, backend-agent), US-006 (3, backend-agent), US-007 (3, frontend-agent).

**Related:** US-003, US-005, US-006, US-007

### SPRINT-3 · approved · source: plan:Sprint 3

Third sprint (capacity 20) delivering photos, tags/categories, favourites and recipe-list browsing.

Goal: photos, tags/categories, favourites and browsing the recipe list. Story points: US-008 (8, backend-agent) with tasks US-008-T1 implement photo upload endpoint, US-008-T2 implement photo removal endpoint (backend-agent), US-008-T3 build photo upload/preview/remove UI (frontend-agent); US-009 (5, backend-agent); US-010 (3, backend-agent); US-011 (3, frontend-agent).

**Related:** US-008, US-009, US-010, US-011

### SPRINT-4 · approved · source: plan:Sprint 4

Fourth sprint (capacity 20) adding keyword search and combined tag/category/favourite filtering.

Goal: keyword search and combined tag/category/favourite filtering. Story points: US-012 (8, integration-agent) with tasks US-012-T1 stand up Meilisearch index and sync pipeline (integration-agent), US-012-T2 wire keyword search into GET /recipes (backend-agent), US-012-T3 build search input with no-results state (frontend-agent); US-013 (5, integration-agent).

**Related:** US-012, US-013

### SPRINT-5 · approved · source: plan:Sprint 5

Fifth and final sprint (capacity 20) polishing the responsive layout across phone, tablet and desktop.

Goal: responsive layout polish across phone, tablet and desktop. Story points: US-014 (8, frontend-agent) with tasks US-014-T1 responsive layout for list and detail views, US-014-T2 responsive layout for forms, filters and navigation (frontend-agent), US-014-T3 cross-device QA pass (qa-agent).

**Related:** US-014
<!-- sdlc:auto:end narrative -->
