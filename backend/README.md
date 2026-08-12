# Datalytics Backend (FastAPI + PostgreSQL)

## Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
copy .env.example .env       # then fill in DATABASE_URL
```

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

## Architecture

Routes → Controllers → Services → Models/Database

- `routes/` — FastAPI path operations only, no business logic.
- `controllers/` — orchestrate a request: call services, shape the response schema.
- `services/` — business logic (tenant resolution, password hashing, auth rules).
- `models/` — SQLAlchemy models mapped to the existing `tenants` and `users` tables.
- `schemas/` — Pydantic request/response validation.
- `utils/normalization.py` — tenant name and email normalization, reused by services.
- `exception_handlers.py` — centralized mapping of domain errors to HTTP responses.

## Endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`

## Database constraints (inspected against the live schema)

Confirmed on the actual database:

- `users.email` has a unique constraint (`users_email_key`). Duplicate-email races
  are caught via `IntegrityError` on commit and mapped to `409`.
- `tenants.domain` has a unique constraint (`tenants_domain_key`).
- `tenants.tenant_name` has **no unique constraint**. The service does a
  find-then-create for the tenant, but without a DB constraint this is not fully
  race-safe under concurrent registrations for the same organization — two
  simultaneous requests for a brand-new tenant name could each create a separate
  tenant row. Add a unique constraint on `tenants.tenant_name` (the normalized
  value, e.g. `"ABC"`) via migration to close this gap.
- `tenants.is_active` and `users.is_active` are `smallint` (0/1) columns, not
  `boolean`. The SQLAlchemy models use a `SmallIntBoolean` type decorator
  (`app/database/types.py`) so the rest of the app can keep working with plain
  Python `bool`.
