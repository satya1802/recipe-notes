# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Sign up with email and password | US-001 | 1 | POST /auth/signup, api, db, users, web | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-002 | EPIC-001 | Log in and log out | US-002 | 1 | POST /auth/login, POST /auth/logout, api, db, sessions, users, web | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-003 | EPIC-001 | Keep each account's recipes private | US-003 | 2 | GET /recipes, GET /recipes/{id}, api, db, recipes, users | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-004 | EPIC-002 | Create a recipe | US-004, US-004-T1, US-004-T2, US-004-T3 | 1 | POST /recipes, api, db, recipes, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-005 | EPIC-002 | Edit a recipe | US-005 | 2 | PUT /recipes/{id}, api, db, recipes, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Delete a recipe | US-006 | 2 | DELETE /recipes/{id}, api, db, recipes, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Open and read a single recipe | US-007 | 2 | GET /recipes/{id}, api, recipes, web | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-008 | EPIC-003 | Attach a photo to a recipe | US-008, US-008-T1, US-008-T2, US-008-T3 | 3 | DELETE /recipes/{id}/photo, POST /recipes/{id}/photo, api, db, object_storage, recipes, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-004 | Tag and categorise a recipe | US-009 | 3 | GET /tags, POST /recipes, PUT /recipes/{id}, api, db, recipe_tags, recipes, tags, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-010 | EPIC-004 | Mark a recipe as a favourite | US-010 | 3 | PUT /recipes/{id}, api, db, recipes, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-011 | EPIC-005 | Browse my recipe list | US-011 | 3 | GET /recipes, api, recipes, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-005 | Search recipes by keyword | US-012, US-012-T1, US-012-T2, US-012-T3 | 4 | GET /recipes, api, recipes, search, tags, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-005 | Filter recipes by tag, category and favourite status | US-013 | 4 | GET /recipes, api, recipes, search, tags, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-014 | EPIC-006 | Use the app across phone, tablet and desktop | US-014, US-014-T1, US-014-T2, US-014-T3 | 5 | web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
