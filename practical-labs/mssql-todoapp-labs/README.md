# Practical Lab: MS SQL Server `TodoAppDB` (Labs 01–34)

Complete T-SQL lab solutions covering database initialization, read-only DQL queries, safe DML modifications, and DDL schema evolution on the `TodoAppDB` schema (`dbo.Users`, `dbo.Categories`, `dbo.Tasks`).

---

## 1. Script Execution Order

Run all four scripts sequentially in **SQL Server Management Studio (SSMS)** against `localhost\SQLEXPRESS`:

| # | File | Scope | Key T-SQL Features Practiced |
| :---: | :--- | :--- | :--- |
| 0 | [`00-setup-schema-and-seed.sql`](./00-setup-schema-and-seed.sql) | Schema & Seed | `CREATE DATABASE`, `IDENTITY(1,1)`, `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK`, `DEFAULT GETDATE()`, multi-row `INSERT`, and seed verification `INNER JOIN`. |
| 1 | [`01-dql-select-labs-01-20.sql`](./01-dql-select-labs-01-20.sql) | Labs 01–20 (DQL) | `SELECT`, `WHERE`, `ORDER BY`, `LIKE`, `IS NULL` / `IS NOT NULL`, `DISTINCT`, `COUNT(*)`, `GROUP BY`, `HAVING`, multi-table `INNER JOIN`, `TOP (5)`, `CASE` urgency logic, and `IN` subqueries. |
| 2 | [`02-dml-modification-labs-21-27.sql`](./02-dml-modification-labs-21-27.sql) | Labs 21–27 (DML) | Single & multi-row `INSERT`, dynamic `UserID` lookup via `DECLARE`, `UPDATE` with `DATEADD()`, pre-delete `SELECT` previews, and targeted `DELETE` verification. |
| 3 | [`03-ddl-schema-labs-28-34.sql`](./03-ddl-schema-labs-28-34.sql) | Labs 28–34 (DDL) | `ALTER TABLE ADD/ALTER/DROP COLUMN`, `ADD CONSTRAINT CHECK`, `CREATE INDEX`, child table creation (`dbo.TaskComments` with FK), `DROP TABLE`, and FK dependency order analysis. |

---

## 2. Verification Proofs

- ![DQL Query Results (Labs 01–20)](./assets/screenshots/01-dql-results.png)
- ![DML Execution Verification (Labs 21–27)](./assets/screenshots/02-dml-execution.png)
- ![DDL Execution Verification (Labs 28–34)](./assets/screenshots/03-ddl-execution.png)