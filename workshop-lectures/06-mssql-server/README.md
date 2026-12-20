# Module 06: Relational Databases & Microsoft SQL Server (SSMS)

Hands-on T-SQL scripts and reference notes covering RDBMS fundamentals, SQL Server Management Studio (SSMS) scripting, `TodoAppDB` schema design, seed data, CRUD operations, aggregations, and table joins.

---

## 1. Practice Scripts (Run in Order)

| # | Script | Category | Concepts Demonstrated |
| :--- | :--- | :--- | :--- |
| 1 | [`01-sql-server-basics-unicode.sql`](./01-sql-server-basics-unicode.sql) | Basics / Metadata | `SYSTEM_USER`, `@@VERSION`, `DB_NAME()`, string concatenation, and `VARCHAR` vs. Unicode `NVARCHAR` (`N'...'` prefix with Devanagari text). |
| 2 | [`02-todoapp-schema-ddl.sql`](./02-todoapp-schema-ddl.sql) | DDL | `CREATE DATABASE`, `GO` batch separators, `IDENTITY(1,1)`, `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `DEFAULT GETDATE()`, `CHECK` constraints, and safe single-user database reset. |
| 3 | [`03-todoapp-seed-dml.sql`](./03-todoapp-seed-dml.sql) | DML | Multi-row `INSERT INTO` statements populating `dbo.Users`, `dbo.Categories`, and `dbo.Tasks` with valid foreign-key relationships. |
| 4 | [`04-queries-dml-dql-joins.sql`](./04-queries-dml-dql-joins.sql) | DML & DQL | `SELECT ... WHERE`, `ORDER BY`, `UPDATE`, `COUNT(*)`, `GROUP BY`, `INNER JOIN` (Tasks & Users), and `LEFT JOIN` (Tasks & Categories). |

---

## 2. Core Database Concepts

### Relational Database Management Systems (RDBMS)
- An **RDBMS** stores structured data in tables (relations) linked by **Primary Keys** and **Foreign Keys**, enforcing referential integrity and constraints at the database layer.
- Common RDBMS platforms include **Microsoft SQL Server**, **PostgreSQL**, **MySQL**, **MariaDB**, and **Oracle Database**.

### SSMS: GUI Operations vs. SQL Scripting
- **SQL Server Management Studio (SSMS)** supports both graphical table/database management (Object Explorer) and reproducible **T-SQL scripts**.
- Scripting schema definitions and seed data in `.sql` files ensures environments can be version-controlled in Git and rebuilt identically across local workstations and cloud servers (such as AWS EC2).

### SQL Sub-Languages

| Sub-Language | Role | Key Commands Practiced |
| :--- | :--- | :--- |
| **DDL** *(Data Definition Language)* | Defines and modifies database objects and constraints | `CREATE`, `ALTER`, `DROP` |
| **DML** *(Data Manipulation Language)* | Inserts, updates, and removes table records | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** *(Data Query Language)* | Retrieves, filters, sorts, aggregates, and joins data | `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, `JOIN` |

### `TodoAppDB` Schema Overview
```text
dbo.Users (1) ──────< (N) dbo.Tasks (N) >────── (0..1) dbo.Categories
 - UserID (PK)             - TaskID (PK)                 - CategoryID (PK)
 - FullName                - Title                       - CategoryName (UNIQUE)
 - Email (UNIQUE)          - Description
 - CreatedAt               - UserID (FK -> Users)
                           - CategoryID (FK -> Categories, NULL)
                           - Status (CHECK: Pending | In Progress | Completed)
                           - DueDate
                           - CreatedAt
```

### T-SQL Tips Highlighted in Practice
- **`GO` Batch Separator:** `GO` is an SSMS/sqlcmd utility command (not T-SQL syntax) that splits a script into independent execution batches—required between `CREATE DATABASE` and `USE`.
- **`N'...'` Unicode Prefix:** Prefixing string literals with `N` preserves non-ASCII characters (such as Devanagari script) in `NVARCHAR` columns without character corruption.

---

## 3. How to Run in SSMS
1. Open **SQL Server Management Studio (SSMS)** and connect to your local SQL Server Express instance (`localhost\SQLEXPRESS`).
2. Execute the scripts in order (`01` → `02` → `03` → `04`) using **F5** (or highlight individual queries for selective execution).

---

## 4. Output Screenshots
- ![SQL Server Unicode & Metadata Output](./assets/screenshots/01-sql-basics-unicode.png)
- ![TodoAppDB Tables in SSMS Object Explorer](./assets/screenshots/02-todoapp-schema-tables.png)
- ![SQL Joins and Group By Results](./assets/screenshots/04-joins-groupby-results.png)