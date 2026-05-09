# 💰 Salary Management System

A full-stack salary management tool for HR Managers to manage 10,000+ employees and view salary insights.

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Ruby on Rails 8 (API mode) |
| **Frontend** | React 19 + Vite + Ant Design |
| **Database** | PostgreSQL |
| **Authentication** | JWT (JSON Web Tokens) |
| **Pagination** | Kaminari |

## 📋 Features

### Employee Management
- ✅ Add, view, update, and delete employees
- ✅ Search by name, email, job title
- ✅ Filter by country, department
- ✅ Sort by any column
- ✅ Pagination (25 per page, configurable)

### Salary Insights Dashboard
- ✅ Min, max, average salary by country
- ✅ Average salary by job title in a country
- ✅ Department-wise salary breakdown
- ✅ Headcount per country
- ✅ Organization-wide summary (total employees, payroll, etc.)

### Authentication
- ✅ JWT-based login & signup
- ✅ Protected API endpoints
- ✅ Token-based session management

## 🚀 Getting Started

### Prerequisites
- Ruby 3.2+
- Node.js 18+
- PostgreSQL 14+

### Backend Setup

```bash
# Clone the repo
git clone <repo-url>(https://github.com/VarshaRaik/salary_management_system.git)
cd salary_management_system

# Install gems
bundle install

# Create and migrate database
bin/rails db:create db:migrate

# Seed 10,000 employees + default HR user
bin/rails db:seed

# Start Rails server
bin/rails server -p 3000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Default Login
```
Email:    hr@company.com
Password: password123
```

## 🧪 Running Tests

### Backend Tests (Minitest)
```bash
bin/rails db:test:prepare
bin/rails test
```

### Frontend Tests (Vitest)
```bash
cd frontend
npm test
```

## 📁 Project Structure

```
salary_management_system/
├── app/
│   ├── controllers/
│   │   └── api/v1/
│   │       ├── auth_controller.rb          # Login/Signup
│   │       ├── employees_controller.rb     # CRUD
│   │       └── insights_controller.rb      # Salary insights
│   ├── models/
│   │   ├── employee.rb                     # Validations + scopes
│   │   └── user.rb                         # Auth model
│   └── controllers/concerns/
│       └── jwt_authenticatable.rb          # JWT logic
├── db/
│   ├── data/
│   │   ├── first_names.txt                 # 200 first names
│   │   └── last_names.txt                  # 200 last names
│   └── seeds.rb                            # Performance-optimized seed (insert_all)
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── EmployeeTable.jsx           # Table + search + filter
│       │   ├── EmployeeForm.jsx            # Add/Edit modal
│       │   └── InsightsDashboard.jsx       # Charts + stats
│       ├── pages/
│       │   ├── EmployeesPage.jsx
│       │   ├── DashboardPage.jsx
│       │   └── LoginPage.jsx
│       └── services/
│           └── api.js                      # Axios + JWT interceptor
├── test/                                   # Minitest suite
├── docs/
│   ├── planning.md
│   ├── architecture.md
│   ├── trade-offs.md
│   └── prompts.md
└── README.md
```

## 📊 API Endpoints

### Auth (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/signup` | Create account |
| POST | `/api/v1/auth/login` | Login, get JWT token |
| GET | `/api/v1/auth/me` | Current user info |

### Employees (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/employees` | List (paginated, searchable) |
| GET | `/api/v1/employees/:id` | Show one |
| POST | `/api/v1/employees` | Create |
| PUT | `/api/v1/employees/:id` | Update |
| DELETE | `/api/v1/employees/:id` | Delete |

### Insights (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/insights/by_country` | Salary stats by country |
| GET | `/api/v1/insights/by_job_title` | Avg salary by job title + country |
| GET | `/api/v1/insights/by_department` | Stats by department |
| GET | `/api/v1/insights/headcount` | Employee count per country |
| GET | `/api/v1/insights/summary` | Org-wide summary |

## 🌱 Seed Script Performance
- Uses `insert_all` for bulk insertion (not individual creates)
- 10,000 employees seeded in ~2-3 seconds
- Names generated from `first_names.txt` × `last_names.txt` combinations

## 📝 License
MIT
