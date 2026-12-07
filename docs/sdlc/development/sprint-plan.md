# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Accounts (sign-up, login/logout) and the ability to create a recipe

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Sign up with email and password | 5 | backend-agent | — |
| US-002 | Story | Log in and log out | 5 | backend-agent | US-001 |
| US-004 | Story | Create a recipe | 8 | backend-agent | US-002 |
| ↳ US-004-T1 | Task | Add recipes table migration | — | backend-agent | — |
| ↳ US-004-T2 | Task | Implement POST /recipes endpoint | — | backend-agent | — |
| ↳ US-004-T3 | Task | Build recipe creation form | — | frontend-agent | — |

## Sprint 2: Sprint 2

Complete recipe CRUD (edit, delete, read) and enforce per-account privacy

Capacity: 20 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-003 | Story | Keep each account's recipes private | 5 | security-agent | US-002, US-004 |
| US-005 | Story | Edit a recipe | 5 | backend-agent | US-004 |
| US-006 | Story | Delete a recipe | 3 | backend-agent | US-004 |
| US-007 | Story | Open and read a single recipe | 3 | frontend-agent | US-004 |

## Sprint 3: Sprint 3

Photos, tags/categories, favourites and browsing the recipe list

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | Attach a photo to a recipe | 8 | backend-agent | US-004 |
| ↳ US-008-T1 | Task | Implement photo upload endpoint | — | backend-agent | — |
| ↳ US-008-T2 | Task | Implement photo removal endpoint | — | backend-agent | — |
| ↳ US-008-T3 | Task | Build photo upload/preview/remove UI | — | frontend-agent | — |
| US-009 | Story | Tag and categorise a recipe | 5 | backend-agent | US-004 |
| US-010 | Story | Mark a recipe as a favourite | 3 | backend-agent | US-004 |
| US-011 | Story | Browse my recipe list | 3 | frontend-agent | US-004 |

## Sprint 4: Sprint 4

Keyword search and combined tag/category/favourite filtering

Capacity: 20 points · Committed: 13

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-012 | Story | Search recipes by keyword | 8 | integration-agent | US-004, US-009 |
| ↳ US-012-T1 | Task | Stand up Meilisearch index and sync pipeline | — | integration-agent | — |
| ↳ US-012-T2 | Task | Wire keyword search into GET /recipes | — | backend-agent | — |
| ↳ US-012-T3 | Task | Build search input with no-results state | — | frontend-agent | — |
| US-013 | Story | Filter recipes by tag, category and favourite status | 5 | integration-agent | US-009, US-010, US-012 |

## Sprint 5: Sprint 5

Responsive layout polish across phone, tablet and desktop

Capacity: 20 points · Committed: 8

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-014 | Story | Use the app across phone, tablet and desktop | 8 | frontend-agent | US-007, US-011, US-013 |
| ↳ US-014-T1 | Task | Responsive layout for list and detail views | — | frontend-agent | — |
| ↳ US-014-T2 | Task | Responsive layout for forms, filters and navigation | — | frontend-agent | — |
| ↳ US-014-T3 | Task | Cross-device QA pass | — | qa-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
