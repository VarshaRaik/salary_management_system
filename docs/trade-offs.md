# Trade-offs

## 1. PostgreSQL vs SQLite
**Chose PostgreSQL** — Already configured in the project. Better for aggregation queries (GROUP BY, AVG, MIN, MAX) on 10k+ records. SQLite would work but PG scales better.

## 2. Kaminari vs Pagy for Pagination
**Chose Kaminari** — More popular, well-documented, simpler API. Pagy is faster but the difference is negligible for 10k records.

## 3. Ant Design vs Material UI
**Chose Ant Design** — Better table components with built-in sorting/filtering, good form components, and chart-friendly.

## 4. `insert_all` vs `create` in seeds
**Chose `insert_all`** — Skips validations and callbacks but is 10-50x faster for bulk inserts. Since seed data is generated programmatically, validations aren't needed.

## 5. SQL Aggregation vs Ruby Computation
**Chose SQL-level aggregation** — `Employee.group(:country).average(:salary)` pushes computation to the database, which is orders of magnitude faster than loading all records into Ruby memory.

## 6. API Versioning (v1 namespace)
**Added `/api/v1/`** prefix — Minimal overhead now, but allows non-breaking API changes in the future.

## 7. Single Employee Table vs Normalized Design
**Chose single table** — For 10k employees with the given requirements, a single `employees` table is sufficient. Normalizing country/department into separate tables would add complexity without meaningful benefit at this scale.
