# Multi-Tenant SaaS Angular Platform

## 1) Microfrontend Architecture

```text
Shell (Host)
  |- Dashboard MF
  |- Billing MF
  |- Reports MF
  |- Admin MF
  |- Analytics MF
```

- Host app: `shell`
- Remotes: `dashboard`, `billing`, `reports`, `admin`, `analytics`
- Dynamic remote resolution: runtime config endpoint (`/runtime/config`) with fallback to `shell/public/module-federation.manifest.json`
- Shared runtime libs: `@platform/core` (`libs/platform/src`)
- Remote resilience: timeout + per-remote failure counters + route-level degradation page

### Independent deployment model

- Each MF builds and deploys independently.
- Runtime config controls remote URL and version per tenant.
- Rollback is config-level (no shell build required).

### Team boundaries

- Platform team: shell, config/theming, SDK contracts, observability.
- Domain teams: respective MF code and release cadence.

## 2) White-Label Theming Engine

- Runtime theme payload: `shell/public/assets/mock/tenant-theme.default.json`
- Service: `ThemeService` in `libs/platform/src/lib/theme/theme.service.ts`
- Capabilities:
  - tenant logo swap
  - dark/light/auto mode
  - token-based CSS variables
  - scoped custom CSS injection

## 3) Platform SDK for Tenant Extensions

- Contracts: `libs/platform/src/lib/sdk/platform-sdk.ts`
- Provides:
  - plugin manifest contract
  - widget/route/rule contributions
  - permission model
  - runtime context shape

## 4) Multi-Region AWS Architecture

```text
Route53 (latency + health checks)
  -> CloudFront + WAF + Shield
    -> S3 static assets (shell + remotes)
    -> API Gateway
      -> Lambda / EKS services
        -> Aurora Global DB
        -> ElastiCache Redis
        -> OpenSearch
```

- Regions: `ap-south-1`, `eu-central-1`, `us-east-1`
- DR target: RPO < 60s, RTO < 15m
- Deployment: canary + blue/green
- Observability: CloudWatch + X-Ray + OTEL exporter

Terraform sample: `infra/terraform/main.tf`

## 5) Multi-Tenant Data Strategies

- Shared DB with `tenant_id`: cost-effective, strict guardrails required.
- Schema per tenant: moderate isolation, migration complexity.
- DB per tenant: strongest isolation, highest cost.
- Hybrid (recommended): dedicated resources for enterprise/regulatory tenants; shared for standard tiers.

## 6) Security Model

- JWT + OIDC/SAML
- RBAC + ABAC policy checks
- mTLS for internal services
- CSP + Trusted Types + OWASP controls
- Tenant boundary enforcement in API and persistence layers
- Audit logging with immutable event stream

## 7) Feature Dependency Graph

```text
Shell
 ├── Core
 ├── Auth
 ├── Config
 ├── Theme
 ├── SDK
 ├── Dashboard MF
 ├── Billing MF
 ├── Reports MF
 └── Admin MF
```

Rule: remotes cannot import other remotes directly; all shared behavior routes through platform libs.

## 8) DevOps / CI-CD

- Nx affected pipelines (`nx affected -t build,test,lint`)
- Per-MF pipeline and artifact promotion
- Canary tenant cohort gating
- Blue/Green promotion gates for shell and backend APIs

Pipeline sample: `.github/workflows/mf-billing.yml`

## 9) Performance Strategy

- Standalone Angular architecture with OnPush-ready component model
- Lazy route loading for all remotes
- Runtime config and theme cached with fallback
- CDN immutable assets + ETag
- Service worker support can be added per shell for offline shell assets

## 10) Tenant Onboarding (<5 min)

```text
POST /platform/v1/tenants
  -> TenantCreated event
    -> Identity provisioning
    -> DB/schema allocation
    -> Runtime config generation
    -> DNS/subdomain + cert
    -> Feature/license assignment
  -> TenantReady event
```

Mock API contracts:

- `mock-api/runtime-config.response.json`
- `mock-api/tenant-create.request.json`
- `mock-api/tenant-create.response.json`
- `mock-api/tenant-status.response.json`
