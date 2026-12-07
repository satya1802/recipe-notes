<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Approved stack. Built as a Vite SPA on Firebase Hosting serving a responsive recipe editor and search-as-you-type; reads the API base URL from VITE_API_BASE_URL and sends the opaque session token as a Bearer header since it runs on a different origin from the API.

## Consequences

A separate SPA origin means no cookie sharing with the API, so sessions are carried as Bearer tokens in client-managed storage rather than HttpOnly cookies.
<!-- sdlc:auto:end adr -->