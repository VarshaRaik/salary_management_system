# Salary Management System — Planning

## Overview
A salary management tool for an HR Manager to manage 10,000 employees and view salary insights.

## User Persona
**HR Manager** — needs to add/edit/delete employees and view salary analytics by country and job title.

## Data Model

### Employee
| Field       | Type    | Constraints               |
|-------------|---------|---------------------------|
| id          | bigint  | PK, auto-increment        |
| full_name   | string  | NOT NULL                  |
| job_title   | string  | NOT NULL                  |
| department  | string  | NOT NULL                  |
| country     | string  | NOT NULL                  |
| salary      | decimal | NOT NULL, precision 12,2  |
| email       | string  | NOT NULL, unique           |
| hire_date   | date    | NOT NULL                  |
| created_at  | datetime| auto                      |
| updated_at  | datetime| auto                      |

### Database Indexes
- `index_employees_on_country` — for country-based salary insights
- `index_employees_on_job_title_and_country` — for job title + country queries
- `index_employees_on_email` — unique, for lookups
- `index_employees_on_department` — for department-wise metrics

## API Endpoints

### Employees CRUD
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | /api/v1/employees         | List (paginated, searchable, filterable) |
| GET    | /api/v1/employees/:id     | Show one employee    |
| POST   | /api/v1/employees         | Create employee      |
| PUT    | /api/v1/employees/:id     | Update employee      |
| DELETE | /api/v1/employees/:id     | Delete employee      |

### Salary Insights
| Method | Endpoint                           | Description                              |
|--------|-------------------------------------|------------------------------------------|
| GET    | /api/v1/insights/by_country         | Min, max, avg salary per country         |
| GET    | /api/v1/insights/by_job_title       | Avg salary by job title in a country     |
| GET    | /api/v1/insights/by_department      | Avg salary by department                 |
| GET    | /api/v1/insights/headcount          | Employee count per country               |
| GET    | /api/v1/insights/summary            | Overall org-wide summary stats           |

## Seed Strategy
- Read `first_names.txt` and `last_names.txt` from `db/seed_data/`
- Combine randomly to form full names
- Use `insert_all` for bulk insert (performance)
- Generate 10,000 employees in batches of 2,000

## Frontend
- React app in `/frontend` folder
- Pages: Employee List, Add/Edit Employee, Dashboard (Insights)
- Component library: Ant Design
- API calls via Axios

## Testing
- Minitest for Rails (models + controllers)
- Request specs for API endpoints
- Model validations and scopes tested
