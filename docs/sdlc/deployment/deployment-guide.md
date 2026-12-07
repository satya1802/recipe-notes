# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Recipe Web SPA | Firebase Hosting | Static React 19 build | CDN-served static assets | dev |
| Recipe API + Search VM | Compute Engine VM | Docker: FastAPI 0.115 (uvicorn) container and Meilisearch v1.10.3 container | single small VM (low concurrency) | dev |
| Recipe Database | Cloud SQL for PostgreSQL 16 | PostgreSQL 16 | single instance, automated backups | dev |
| Container Images | Artifact Registry | Docker image registry | n/a | dev |
| Secrets & Settings | Secret Manager | managed secrets | n/a | dev |
| Photo Object Storage | Amazon S3 | managed object storage (external saas) | managed | dev |
| Transactional Email | SendGrid | managed email (external saas) | managed | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_Recipe_Web_SPA["Recipe Web SPA<br/>Firebase Hosting"]
  n_Recipe_API___Search_VM["Recipe API + Search VM<br/>Compute Engine VM"]
  n_Recipe_Database["Recipe Database<br/>Cloud SQL for PostgreSQL 16"]
  n_Container_Images["Container Images<br/>Artifact Registry"]
  n_Secrets___Settings["Secrets & Settings<br/>Secret Manager"]
  n_Photo_Object_Storage["Photo Object Storage<br/>Amazon S3"]
  n_Transactional_Email["Transactional Email<br/>SendGrid"]
  n_Recipe_Web_SPA -->|"HTTPS (Authorization: Bearer)"| n_Recipe_API___Search_VM
  n_Recipe_API___Search_VM -->|"PostgreSQL/TLS"| n_Recipe_Database
  n_Recipe_API___Search_VM -->|"HTTPS (S3 API)"| n_Photo_Object_Storage
  n_Recipe_API___Search_VM -->|"HTTPS (SendGrid API)"| n_Transactional_Email
  n_Recipe_API___Search_VM -->|"HTTPS"| n_Secrets___Settings
```
<!-- sdlc:auto:end topology -->
