# Architecture

## System Overview

```
┌─────────────────┐       HTTP/JSON        ┌─────────────────────┐
│   React Frontend│ ◄───────────────────► │  Rails 8 API (BE)   │
│   (Port 3001)   │                        │  (Port 3000)        │
└─────────────────┘                        └────────┬────────────┘
                                                    │
                                                    ▼
                                           ┌─────────────────┐
                                           │   PostgreSQL     │
                                           └─────────────────┘
```

## Tech Stack

| Layer     | Technology               | Reason                                  |
|-----------|--------------------------|------------------------------------------|
| Backend   | Ruby on Rails 8 (API)    | JD requirement, mature, fast dev         |
| Database  | PostgreSQL               | Already configured, robust for analytics |
| Frontend  | React + Ant Design       | Modern, rich component library           |
| Testing   | Minitest                 | Ships with Rails, fast, simple           |

## Key Design Decisions

1. **API-only Rails** — No server-rendered views; React handles UI
2. **Namespaced API (v1)** — Future versioning support
3. **Database-level aggregation** — Salary insights computed via SQL `GROUP BY`, not Ruby loops
4. **Bulk insert for seeds** — `insert_all` skips Active Record callbacks for speed
5. **Pagination via `kaminari`** — Efficient paginated listing of 10k records
6. **Indexed columns** — country, job_title, department indexed for fast queries
7. **CORS enabled** — So React frontend can call Rails API

## Folder Structure
```
salary_management_system/
├── app/
│   ├── controllers/api/v1/    # Namespaced API controllers
│   ├── models/                # Employee model
│   └── ...
├── db/
│   ├── seed_data/             # first_names.txt, last_names.txt
│   └── seeds.rb               # Bulk seed script
├── frontend/                  # React application
├── docs/                      # Planning, architecture, trade-offs
└── test/                      # Minitest specs
```
