<!-- sdlc:auto:start adr -->
# ADR-0004: Use Google Cloud for Cloud

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- Google Cloud
- Azure
- On-prem

## Decision Outcome

Chosen option: Google Cloud, because Approved stack. The app container and Meilisearch run on Compute Engine, PostgreSQL on Cloud SQL, the SPA on Firebase Hosting, images in Artifact Registry and secrets in Secret Manager, deployed from GitHub via Workload Identity Federation.

## Consequences

Photo storage and email use the approved external Amazon S3 and SendGrid saas rather than Google-native equivalents, so their credentials are held in Secret Manager and calls cross out to those providers.
<!-- sdlc:auto:end adr -->