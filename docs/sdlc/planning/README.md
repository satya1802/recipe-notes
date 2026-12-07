# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Email/password sign-up and login giving each home cook a private account, with recipes visible only to their owner and secure session/credential handling.

Assumptions: email/password is the only authentication method in this version; no sharing, collaboration, or social sign-in; the product is free with no payments or paid plans, so no billing is involved in account creation. Checkable outcomes stated: passwords stored hashed, sessions expire, signing out ends the session.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Manual create, edit, delete and single-view read of recipes, each holding title, ingredients, steps, free-text notes plus organising metadata and photo from other epics.

Assumption: all recipe content is entered and edited manually by the user; automatic import of recipes from web URLs is out of scope for this version.

**Related:** US-004, US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Users can attach an optional photo to a recipe.

Assumption: each recipe may have one optional photo, uploaded manually and stored via standard cloud object storage.

**Related:** US-008

### EPIC-004 · approved · source: planning:EPIC-004

Organising recipes via tags/categories and a favourite flag -- the defining organisational capability alongside search.

Assumption: tags/categories and the favourite flag are set manually by the owner.

**Related:** US-009, US-010

### EPIC-005 · approved · source: planning:EPIC-005

Browsing the personal recipe list and finding recipes fast through keyword search and filtering by tag/category and favourite status.

Assumption: modest scale (hundreds to low-thousands of recipes per user) with no hard performance constraint; search operates over the signed-in user's own recipes only.

**Related:** US-011, US-012, US-013

### EPIC-006 · approved · source: planning:EPIC-006

Delivered as a responsive web application usable on phone, tablet and desktop, so a user can refer to a recipe on a phone while cooking.

Assumption: this is a responsive web app with no native mobile app.

**Related:** US-014
<!-- sdlc:auto:end narrative -->
