<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Flask
- Django

## Decision Outcome

Chosen option: FastAPI 0.115, because Approved stack. Handles sign-in, recipe CRUD, photo orchestration and search pass-through with little ceremony, pairs naturally with PostgreSQL via SQLAlchemy and keeps a low-traffic app cheap to run in one container on a Compute Engine VM.

## Consequences

Async Python needs care around blocking S3/Meilisearch calls, which are isolated in thin client modules.
<!-- sdlc:auto:end adr -->