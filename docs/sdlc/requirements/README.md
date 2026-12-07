# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK-001 · approved · source: requirements:technology_stack

Approved technology stack: FastAPI backend, PostgreSQL database, React frontend, hosted on Google Cloud.

- Backend: FastAPI 0.115 -- lean Python framework sufficient for sign-in, saving/editing recipes, serving them back and passing search queries through; pairs naturally with PostgreSQL and a search engine for a free, low-traffic app.
- Database: PostgreSQL 16 -- recipes are structured records (title, ingredients, steps, notes, tags, favourite flag, owner) well suited to a relational store; keeps each user's recipes walled off by account; comfortably handles hundreds to low-thousands of recipes per user; can later hold tags/categories without redesign.
- Frontend: React 19 -- must re-flow cleanly across phone, tablet and desktop; handles a responsive, interactive recipe editor and fast search-as-you-type; more than enough for a single-user collection of a few thousand recipes.
- Cloud: Google Cloud.
Product owner directive: design against exactly these, do not substitute.

### REQ-SVC-001 · approved · source: requirements:services

Three external runtime services approved: Meilisearch for search, Amazon S3 for photo storage, SendGrid for transactional email.

- Search: Meilisearch (container getmeili/meilisearch:v1.10.3) -- fast, typo-tolerant search is the app's defining feature, for finding recipes by title, ingredient, note or tag; forgives misspellings unlike plain database search.
- File storage: Amazon S3 (SaaS; env AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, S3_BUCKET) -- durable storage for optional recipe photos outside the database, served to phone and desktop.
- Email: SendGrid (SaaS; env SENDGRID_API_KEY) -- delivers password-reset and verification emails for email/password accounts without running a mail server.
Required API keys/env vars: AWS_ACCESS_KEY_ID, AWS_REGION, AWS_SECRET_ACCESS_KEY, S3_BUCKET, SENDGRID_API_KEY.

### REQ-SCOPE-001 · approved · source: requirements:scope

Delivery scope is lightweight: email/password accounts with a private, manually-managed recipe collection, search/filter, and responsive layout. Automatic recipe import and meal planning are explicitly excluded.

In scope: email and password sign-up/login; create, edit, delete a recipe (title, ingredients, steps, notes); private per-account recipe collection; browse personal recipe list; open and read a single recipe; tag and categorise recipes; mark favourites; basic keyword search and filtering; responsive phone/tablet/desktop layout.
Out of scope -- not to be designed or built: automatic import of recipes from web URLs (scraping/parsing external sites); meal planning across days and auto-generated shopping lists.
Requirements version: 1.

### REQ-FEAT-001 · approved · source: requirements:feature:Sign-in & accounts

Email/password sign-up and login, with logout, and strict per-account privacy of recipes.

- Sign up with email and password: visitor creates an account (email + password meeting stated rules), is signed in and taken to an empty recipe collection; refused with a clear message if email already registered or email/password invalid.
- Log in and log out: registered user logs in with correct email/password and is taken to their collection; can log out to end session; wrong credentials show one generic 'details are incorrect' message without revealing which field was wrong.
- Keep each account's recipes private: signed-in user only ever sees their own recipes when browsing, opening or searching; unauthenticated visitors are sent to log in; direct-link access to another account's recipe is denied.

### REQ-FEAT-002 · approved · source: requirements:feature:Managing recipes

Core CRUD on recipes: create, edit, delete, and open/read a single recipe.

- Create a recipe: title, ingredient list, preparation steps, free-text notes; saved to the owner's collection and appears in their list; refused with a message if the title is missing.
- Edit a recipe: owner can change any field (title/ingredients/steps/notes); updated values stored and shown on next open; clearing the title and saving is refused with a message that a title is required.
- Delete a recipe: owner can delete after confirming a prompt, removing it from list and search results; cancelling the prompt leaves it in place.
- Open and read a recipe: owner opens from list or search results and sees title, ingredients, steps, notes, any photo, tags/category and favourite status on one clear view.

### REQ-FEAT-003 · approved · source: requirements:feature:Recipe photos

Optional single photo per recipe, stored in cloud object storage, with upload validation and removal.

When creating or editing a recipe, a user can upload one optional photo in a supported image format, stored in cloud object storage and shown with the recipe. A user can remove an existing photo and save, leaving the recipe valid without one. (See NFR-008 for format/size validation.)

### REQ-FEAT-004 · approved · source: requirements:feature:Organising recipes

Tagging/categorising recipes and marking/unmarking favourites, with grouped views.

- Tag and categorise a recipe: when creating or editing, add one or more tags or assign a category; stored and shown with the recipe; viewing a tag or category shows recipes grouped under it; removing a tag and saving ends that association.
- Mark a recipe as a favourite: owner can mark/unmark a favourite, flag saved and shown on the recipe and in the list; can choose to view only favourite recipes.

### REQ-FEAT-005 · approved · source: requirements:feature:Finding recipes

Browsing the recipe list, keyword search, and combinable filters by tag/category/favourite.

- Browse my recipe list: signed-in user browses all own recipes showing at least title and favourite status; empty-state message invites creating the first recipe when none exist.
- Search recipes by keyword: searches own recipes by keyword matching title, ingredients, steps, notes or tags; no-match shows a clear no-results message; clearing the term returns the full list.
- Filter by tag, category and favourite: filter by tag/category and favourite status, combinable with keyword search so results match both; clearing filters returns to the full list.

### REQ-FEAT-006 · approved · source: requirements:feature:Responsive layout

App adapts its layout across phone, tablet and desktop screens.

The app adapts its layout to phone, tablet and desktop screens so recipes can be read and managed comfortably on each; larger screens make use of the extra space while keeping the same features available.

### NFR-001 · approved · source: requirements:NFR-001

Privacy: recipes are visible only to their owning account.

[privacy] Each account's recipes are private: a signed-in user sees only recipes belonging to their own account when browsing, opening or searching; visitors who are not signed in see no recipe content; attempting to reach another account's recipe by its direct link or identifier is denied.

### NFR-002 · approved · source: requirements:NFR-002

Security: passwords are stored only as hashes, never as plain text.

[security] User passwords are stored only in hashed form and are never stored or displayed as plain text.

### NFR-003 · approved · source: requirements:NFR-003

Security: sessions end on logout and expire after inactivity.

[security] A signed-in session ends when the user logs out, and an inactive session becomes invalid once it reaches its expiry; in both cases the user must log in again before any recipe can be viewed.

### NFR-004 · approved · source: requirements:NFR-004

Security: login failures give a single generic message, not revealing which field was wrong.

[security] When an email and password combination does not match an account, the user is told the credentials are incorrect without revealing whether the email or the password was the problem.

### NFR-005 · approved · source: requirements:NFR-005

Scalability: supports hundreds to low-thousands of recipes per user at low concurrency, with search scoped to the owner.

[scalability] The app supports individual users each managing a personal collection of hundreds to low-thousands of recipes, with low concurrency; search operates only over the signed-in user's own recipes.

### NFR-006 · approved · source: requirements:NFR-006

Usability: keyword search returns correct matches with no fixed response-time target.

[usability] Keyword search returns the recipes whose title, ingredients, steps, notes or tags match the term and excludes those that do not, so a user can find a recipe quickly without scrolling; no fixed response-time target set for this lightweight personal collection.

### NFR-007 · approved · source: requirements:NFR-007

Usability: layout reflows cleanly across phone, tablet and desktop.

[usability] On a phone-sized screen the recipe list and single recipe fit without horizontal scrolling and all controls stay usable; on tablet and desktop the layout makes use of the larger screen with the same features available.

### NFR-008 · approved · source: requirements:NFR-008

Compatibility: photo uploads limited to supported image formats and a size cap.

[compatibility] Only photos in a supported image format and within the allowed size limit are accepted; files that are not supported images or exceed the size limit are rejected with a message explaining the accepted formats and size limit. No specific size limit was stated in requirements.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-07

**Capabilities in scope:** Email and password sign-up and login, Create, edit and delete a recipe (title, ingredients, steps, notes), Private per-account recipe collection, Browse the personal recipe list, Open and read a single recipe, Tag and categorise recipes, Mark recipes as favourites, Basic keyword search and filtering, Responsive phone, tablet and desktop layout, Email and password authentication

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The server's job is modest and well-defined: sign-in, saving and editing recipes, serving them back, and passing search queries through. FastAPI (the default) is a lean Python framework that does this with little ceremony and pairs naturally with PostgreSQL and a search engine, keeping a free, low-traffic app cheap to run. |
| cloud | Google Cloud | — |
| database | PostgreSQL | Recipes are structured records — title, ingredients, steps, notes, tags, favourite flag, owner — which is exactly what a relational database stores cleanly, and it keeps each user's recipes reliably walled off to their own account. At hundreds to low-thousands of recipes per user it will never be stretched, and the same database can later hold tags and categories without redesign. |
| frontend | React | Your cook uses this on a phone propped up in the kitchen, on a tablet and on a desktop, so the screen has to re-flow cleanly to each. React is the platform default and handles a responsive, interactive recipe editor and fast-feeling search-as-you-type well. For a single-user collection of a few thousand recipes it is more than enough. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Account and Authentication

Email and password sign-up and login giving each home cook a private account. Recipes are visible only to the account that owns them. Session and credential security are stated as checkable outcomes: passwords are stored hashed, sessions expire, and signing out ends the session. Assumptions: email/password is the only authentication method in this version; there is no sharing, collaboration, or social sign-in; the product is free with no payments or paid plans, so no billing is involved in account creation.

### US-001: Sign up with email and password

**Priority:** critical

> As a new home cook, I want to create an account using my email address and a password, so that I have a private place to keep my own recipes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am a visitor who does not have an account | I submit the sign-up form with a valid email address and a password that meets the stated rules | my account is created, I am signed in, and I am taken to my (initially empty) recipe collection |
| AC-002 | I am on the sign-up form | I enter an email address that already has an account | the account is not created and I see a message telling me the email is already registered |
| AC-003 | I am on the sign-up form | I enter an invalid email format or a password that does not meet the stated rules | the account is not created and I see a validation message explaining what to fix |
| AC-004 | a password has been set during sign-up | the account record is stored | the password is stored only in hashed form and is never stored or displayed as plain text |

### US-002: Log in and log out

**Priority:** critical

> As a registered home cook, I want to log in with my email and password and log out when finished, so that only I can reach my recipes and I can end my session when I step away.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have an account | I submit the login form with my correct email and password | I am signed in and taken to my recipe collection |
| AC-006 | I am on the login form | I submit an email and password combination that does not match an account | I am not signed in and I see a message that the credentials are incorrect, without revealing which field was wrong |
| AC-007 | I am signed in | I choose to log out | my session ends and visiting a recipe page afterwards requires me to log in again |
| AC-008 | I have been signed in and inactive | my session reaches its expiry | the session is no longer valid and I am asked to log in again before I can view my recipes |

### US-003: Keep each account's recipes private

**Priority:** critical

> As a home cook, I want my recipes to be visible only to me, so that my personal collection and notes stay private.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I am signed in to my account | I browse, open, or search recipes | I see only recipes that belong to my own account and never recipes belonging to any other account |
| AC-010 | I am not signed in | I attempt to open any recipe or the recipe list | I am redirected to log in and no recipe content is shown |
| AC-011 | another account owns a recipe | I attempt to access that recipe by its direct link or identifier while signed in to my own account | access is denied and the recipe content is not shown (this is a single-user private collection with no sharing, collaboration, or social features) |

## EPIC-002: Recipe Creation, Editing and Deletion

Manual create, edit and delete of recipes. A recipe holds a title, ingredient list, preparation steps, free-text personal notes, and the organising metadata and photo covered in other epics. Assumption: all recipe content is entered and edited manually by the user; automatic import of recipes from web URLs is out of scope for this version.

### US-004: Create a recipe

**Priority:** critical

> As a home cook, I want to manually create a new recipe with a title, ingredients, steps and notes, so that I can keep my own recipes in one place.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in | I create a recipe with a title and save it | the recipe is saved to my collection and appears in my recipe list |
| AC-013 | I am creating a recipe | I enter an ingredient list, preparation steps, and free-text personal notes | all of those fields are saved with the recipe and shown when I open it |
| AC-014 | I am creating a recipe | I try to save without a title | the recipe is not saved and I see a message that a title is required |

### US-005: Edit a recipe

**Priority:** high

> As a home cook, I want to edit any field of an existing recipe, so that I can refine a recipe as I cook it and improve it over time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I own a recipe | I change its title, ingredients, steps, or notes and save | the updated values are stored and shown the next time I open the recipe |
| AC-016 | I am editing a recipe | I clear the title and try to save | the change is not saved and I see a message that a title is required |

### US-006: Delete a recipe

**Priority:** high

> As a home cook, I want to delete a recipe I no longer want, so that my collection stays tidy and relevant.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I own a recipe | I choose to delete it and confirm | the recipe is removed from my collection and no longer appears in my list or search results |
| AC-018 | I choose to delete a recipe | I am shown a confirmation prompt and cancel it | the recipe is not deleted and remains in my collection |

### US-007: Open and read a single recipe

**Priority:** high

> As a home cook, I want to open a recipe and read it clearly, so that I can follow it while cooking.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I own a recipe | I open it from my list or search results | I see its title, ingredient list, preparation steps, notes, any photo, tags/category, and favourite status on a single readable view |

## EPIC-003: Recipe Photos

Users can attach an optional photo to a recipe. Assumption: each recipe may have one optional photo, uploaded manually and stored via standard cloud object storage.

### US-008: Attach a photo to a recipe

**Priority:** medium

> As a home cook, I want to upload and attach a photo to a recipe, so that I can see what the finished dish should look like.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I am creating or editing a recipe | I upload a photo in a supported image format | the photo is stored in cloud object storage and displayed with the recipe |
| AC-021 | I upload a file that is not a supported image or exceeds the allowed size | I try to attach it | the upload is rejected and I see a message explaining the accepted formats and size limit |
| AC-022 | a recipe already has a photo | I remove the photo and save | the recipe no longer shows a photo and remains valid without one |

## EPIC-004: Organising Recipes with Tags, Categories and Favourites

The defining capability alongside search: organising recipes so they are easy to find. Users can apply tags/categories to recipes and mark recipes as favourites. Assumption: tags/categories and the favourite flag are set manually by the owner.

### US-009: Tag and categorise a recipe

**Priority:** high

> As a home cook, I want to add tags or a category to a recipe, so that I can group related recipes and find them later.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | I am creating or editing a recipe | I add one or more tags or assign a category and save | those tags/category are stored with the recipe and shown when I open it |
| AC-024 | I own recipes that share a tag or category | I view that tag or category | I see the recipes grouped under it |
| AC-025 | I am editing a recipe's tags | I remove a tag and save | the recipe is no longer associated with that tag |

### US-010: Mark a recipe as a favourite

**Priority:** medium

> As a home cook, I want to flag my best recipes as favourites, so that I can quickly get back to the ones I use most.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | I own a recipe | I mark it as a favourite | the favourite flag is saved and shown on the recipe and in my list |
| AC-027 | a recipe is marked as a favourite | I unmark it | the favourite flag is removed and saved |
| AC-028 | I have favourite recipes | I choose to view only favourites | I see only the recipes I have marked as favourites |

## EPIC-005: Browsing, Search and Filtering

Browsing the personal recipe list and finding recipes fast through keyword search and filtering by tag/category and favourite status. Assumption: scale is modest (hundreds to low-thousands of recipes per user) with no hard performance constraint; search operates over the signed-in user's own recipes only.

### US-011: Browse my recipe list

**Priority:** high

> As a home cook, I want to browse a list of all my recipes, so that I can see what I have saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | I am signed in and have saved recipes | I open my recipe list | I see my recipes listed with at least their title and favourite status, and only recipes that belong to me |
| AC-030 | I am signed in and have not yet saved any recipes | I open my recipe list | I see an empty-state message inviting me to create my first recipe |

### US-012: Search recipes by keyword

**Priority:** critical

> As a home cook, I want to search my recipes by keyword, so that I can find a recipe quickly without scrolling.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | I own recipes whose title, ingredients, steps, notes, or tags contain a word | I search for that word | I see the matching recipes and no recipes that do not match |
| AC-032 | I enter a search term that matches none of my recipes | I run the search | I see a clear no-results message |
| AC-033 | I have run a search | I clear the search term | I return to the full list of my recipes |

### US-013: Filter recipes by tag, category and favourite status

**Priority:** high

> As a home cook, I want to filter my recipes by tag/category and by favourite status, so that I can narrow down to the recipes I want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | I own recipes with different tags or categories | I apply a tag or category filter | I see only recipes that carry the selected tag or category |
| AC-035 | I have applied a filter | I also enter a keyword search | the results show only recipes that match both the filter and the keyword |
| AC-036 | I have applied one or more filters | I clear the filters | I return to the full list of my recipes |

## EPIC-006: Responsive Web Experience

Delivered as a responsive web application usable on phone, tablet and desktop, so a user can refer to a recipe on a phone while cooking. Assumption: this is a responsive web app with no native mobile app.

### US-014: Use the app across phone, tablet and desktop

**Priority:** high

> As a home cook, I want the app to adapt its layout to the device I am using, so that I can read and manage recipes comfortably whether on my phone in the kitchen or at my desktop.

| ID | Given | When | Then |
|---|---|---|---|
| AC-037 | I open the app on a phone-sized screen | I view my recipe list and open a recipe | the layout fits the screen without horizontal scrolling and all controls remain usable |
| AC-038 | I open the app on a tablet or desktop screen | I view and manage recipes | the layout makes use of the larger screen while keeping the same features available |
<!-- sdlc:auto:end epics -->
