<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack. Source of truth for users, sessions, recipes, tags and favourites, enforcing per-owner privacy with user_id foreign keys; comfortably holds hundreds to low-thousands of recipes per user on Cloud SQL for PostgreSQL.

## Consequences

Keyword search is served by Meilisearch rather than SQL, so the index is kept in sync on each write.
<!-- sdlc:auto:end adr -->