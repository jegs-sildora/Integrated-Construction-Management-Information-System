<div align="center">

# ICMIS — Integrated Construction Management Information System

**Construction operations, budgets, procurement, workforce and reporting in one platform.**

[![Live interactive demo](https://img.shields.io/badge/Live_Demo-icmis--erp.netlify.app-e9922c?style=for-the-badge&logo=netlify&logoColor=white)](https://icmis-erp.netlify.app/)
![PHP](https://img.shields.io/badge/PHP-8.x-777BB4?style=flat-square&logo=php&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![Microservices](https://img.shields.io/badge/Architecture-Microservices-1F4E8C?style=flat-square)

<a href="https://icmis-erp.netlify.app/"><img src="demo/assets/logo.png" alt="ICMIS logo" width="110"></a>

</div>

## Overview

**ICMIS** is a construction management system for a regional construction company. It brings project planning, budget proposals and expenses, procurement and inventory, workforce attendance and payroll, and multi-module reporting into one platform.

The repository contains two complementary experiences:

- **Full-stack application** — a PHP 8 frontend backed by an API Gateway and domain microservices with PostgreSQL, Docker Compose and a Render Blueprint.
- **Interactive Netlify demo** — a static, client-side product preview in [`demo/`](demo/) that runs entirely in the browser with sample data, so the workflow can be explored without running the backend.

### Live demo

**[https://icmis-erp.netlify.app/](https://icmis-erp.netlify.app/)**

The demo covers the dashboard, project operations, budget proposals and expenses, procurement and inventory, purchase orders, suppliers, workforce attendance and payroll, financial and operational reports, CSV exports and audit logs.

## Features

### Project operations
- Project lifecycle tracking with status, progress, phases and target dates
- Phase-level progress views and project context across modules
- Search and status filtering in the project workspace

### Budget and cost control
- Project budget dashboards and utilization views
- Budget proposals with line items, approvals and PDF downloads
- Expense tracking, category breakdowns and approval workflows
- Payroll-linked labor expenses and financial reports

### Procurement and inventory
- Supplier registry and accreditation status
- Purchase orders from creation through approval and receiving
- Inventory masterlist with stock levels, reorder points and valuation
- Stock-in and stock-out movement history

### Workforce management
- Employee records, roles, daily rates and project assignments
- Daily attendance tracking with late, absent and leave states
- Payroll processing with Philippine government deductions and payslip exports

### Reporting and administration
- Multi-module reports with PDF and CSV output
- Audit trail for sensitive actions
- JWT authentication and role-based access control across the API Gateway and services

## Architecture

```mermaid
flowchart LR
    UI[PHP Frontend UI] --> Bridge[Module API Bridges]
    Bridge --> Gateway[API Gateway]
    Gateway --> Auth[Auth Service]
    Gateway --> Project[Project Service]
    Gateway --> Budget[Budget Service]
    Gateway --> Procurement[Procurement Service]
    Gateway --> Workforce[Workforce Service]
    Gateway --> Reports[Reports Service]
    Gateway --> Admin[Admin Service]
    Auth --> DB[(PostgreSQL)]
    Project --> DB
    Budget --> DB
    Procurement --> DB
    Workforce --> DB
    Reports --> DB
    Admin --> DB
```

| Component | Responsibility |
| --- | --- |
| `index.php`, `dashboard.php`, `modules/` | Server-rendered frontend, feature pages and AJAX bridge endpoints |
| `services/gateway/` | Single public API entry point with routing and JWT validation |
| `services/auth/` | Authentication, JWT issuing and token validation |
| `services/project/` | Projects, phases, tasks and project-side employee data |
| `services/budget/` | Budget proposals, phases, expenses, reports and summaries |
| `services/procurement/` | Suppliers, purchase orders, inventory and stock movements |
| `services/workforce/` | Employees, assignments, groups, attendance and payroll |
| `services/reports/` | Cross-module report generation and downloads |
| `services/admin/` | Administrative and audit-log APIs |
| `core/`, `config/`, `includes/` | Shared frontend helpers, configuration, layout and assets |
| `db/` | PostgreSQL initialization and seed SQL |
| `demo/` | Static Netlify interactive preview |

## Technology stack

| Layer | Tools |
| --- | --- |
| Frontend | PHP 8 templates, Tailwind CSS, JavaScript, Chart.js, Frappe Gantt, Lucide, Font Awesome |
| Backend | Native PHP 8 services, cURL-based gateway, JWT, RBAC, prepared statements |
| Database | PostgreSQL 16 with SQL initialization and seed scripts |
| Local orchestration | Docker, Docker Compose, BrowserSync |
| Deployment | Render Blueprint, Netlify static demo |
| Documentation | Markdown guides, API references, technical/user manuals |

## Interactive demo

The Netlify demo is a dependency-free static application in `demo/`:

- **Projects** — search, status filters, project details, phase progress, add project
- **Budget** — proposals and approvals, expense recording and approval, reports
- **Procurement** — inventory, purchase orders, approvals, receiving, suppliers, stock movements
- **Workforce** — employees, assignments, attendance, payroll processing
- **Reports** — printable report previews and CSV downloads
- **Audit logs** — trail of demo actions

Demo changes are stored in `localStorage` and can be reset from the header. It uses sample data only; the PHP microservices remain the production backend.

```bash
# Optional: run the static demo locally
npx serve demo

# Publish the demo to Netlify
netlify deploy --prod --dir demo
```

## Run the full stack locally

### Prerequisites

- Docker Desktop with Docker Compose
- PHP 8.2+ (optional when running the frontend outside Docker)
- Git

### Setup

1. Clone the repository and open the project folder.

   ```bash
   git clone https://github.com/jegs-sildora/Integrated-Construction-Management-Information-System.git
   cd Integrated-Construction-Management-Information-System
   ```

2. Create your environment file and set a strong JWT secret.

   ```powershell
   Copy-Item .env.example .env
   ```

   ```bash
   cp .env.example .env
   ```

   Set `JWT_SECRET` in `.env` to a random value of at least 32 characters, for example with `openssl rand -hex 32`.

3. Build and start the stack.

   ```bash
   docker compose up -d --build
   ```

4. Open the applications.

   | Application | URL |
   | --- | --- |
   | Frontend UI | `http://localhost:8080` |
   | API Gateway | `http://localhost:8000` |

5. Stop the stack when finished.

   ```bash
   docker compose down
   ```

   Use `docker compose down -v` to also remove database volumes.

Seeded local credentials and troubleshooting steps are documented in [`docs/running-icmis.md`](docs/running-icmis.md).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD` | Local PostgreSQL credentials for Docker Compose |
| `JWT_SECRET` | Required signing secret for authentication; minimum 32 characters |
| `GATEWAY_URL` | Public/internal API Gateway URL used by the frontend |
| `RENDER_EXTERNAL_URL` | Public URL of the frontend on Render |
| `*_SERVICE_URL` | Internal service URLs used by the gateway and inter-service calls |
| `DATABASE_URL` | PostgreSQL connection string for deployed services |

Never commit real credentials or `.env` files. Copy `.env.example` to `.env` and supply secrets through your local environment or hosting dashboard.

## Project structure

```text
.
├── index.php, dashboard.php     # Frontend entry points
├── modules/                     # Feature UI pages, components and API bridges
├── services/                    # Gateway and domain microservices
├── core/                        # API helper, context, logging
├── config/                      # Application configuration
├── includes/                    # Shared layout, sidebar, header and toast components
├── assets/                      # Brand images and favicons
├── db/                          # PostgreSQL init and seed scripts
├── demo/                        # Static interactive Netlify demo
├── docs/                        # Architecture, PRD, deployment and usage guides
├── docker-compose.yml
├── render.yaml
├── netlify.toml
└── README.md
```

## Testing and verification

The repository uses smoke and phase scripts rather than a formal test framework:

- `php test_full_local.php` — end-to-end local flow against the Docker stack
- `php test_phase1.php` through `php test_phase5.php` — gateway and API checks
- `php test_full_render.php` — production Render smoke checks

Some scripts target external deployments. Review the URLs and credentials inside each script before running it.

## Deployment

- **Netlify demo:** configured in `netlify.toml`; publish directory `demo`.
- **Render full stack:** `render.yaml` defines the gateway, services, frontend and PostgreSQL databases. Follow [`docs/deployment-render.md`](docs/deployment-render.md) for setup and replace all placeholder values with your own secrets.

## Documentation

- [Running ICMIS](docs/running-icmis.md)
- [Deployment guide](docs/deployment-render.md)
- [Product requirements document](docs/icmis-prd.md)
- [Implementation phases](docs/implementation-phases.md)
- [Technical user manual](ICMIS_Technical_User_Manual.md)
- [Repository guidelines](AGENTS.md)

## Author

**Jegrick A. Sildora** — Full Stack Developer

- Portfolio: [jegrick-sildora.netlify.app](https://jegrick-sildora.netlify.app/)
- GitHub: [github.com/jegs-sildora](https://github.com/jegs-sildora)
- Email: [jegs.sildora@gmail.com](mailto:jegs.sildora@gmail.com)
