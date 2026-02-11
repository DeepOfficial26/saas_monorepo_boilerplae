# SaaS Angular Platform (Nx + Module Federation)

Production-oriented starter for a multi-tenant, white-label SaaS frontend platform.

## Included

- Angular + Nx monorepo
- Shell host + five MF remotes (`dashboard`, `billing`, `reports`, `admin`, `analytics`)
- Runtime tenant config loading with fallback mocks
- White-label theme engine (token-based CSS variables)
- Platform SDK contracts for tenant extensions
- Sample architecture, Terraform, CI workflow, and onboarding/runtime mock APIs

## Quick Start

```bash
npm install
npm run start
```

Shell runs with federated dev remotes using:

```bash
npm run start
```

## Core Paths

- Shell app: `shell/`
- Remotes: `dashboard/`, `billing/`, `reports/`, `admin/`, `analytics/`
- Shared platform core: `libs/platform/src/`
- Runtime mocks: `shell/public/assets/mock/`
- Architecture doc: `docs/ARCHITECTURE.md`
- Terraform sample: `infra/terraform/main.tf`
- Mock APIs: `mock-api/`

## Useful Commands

```bash
npm run build
npm run test
npm run lint
npm run affected:build
```
