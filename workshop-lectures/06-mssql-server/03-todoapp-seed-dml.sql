-- 03. TodoAppDB Seed Data (DML — INSERT)

USE [TodoAppDB];
GO

-- Insert sample users
INSERT INTO dbo.Users (FullName, Email)
VALUES
    (N'Aarav Sharma',   N'aarav.sharma@example.com'),
    (N'Priya Nair',     N'priya.nair@example.com'),
    (N'Rohan Verma',    N'rohan.verma@example.com'),
    (N'Meera Kulkarni', N'meera.kulkarni@example.com');
GO

-- Insert task categories
INSERT INTO dbo.Categories (CategoryName)
VALUES
    (N'Personal'),
    (N'Work'),
    (N'Learning'),
    (N'Shopping');
GO

-- Insert sample tasks mapped to Users (1–4) and Categories (1–4)
INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID)
VALUES
    -- Personal (CategoryID = 1)
    (N'Book dentist appointment',     N'Schedule routine 6-month dental checkup and cleaning',          1, 1),
    (N'Pay electricity bill',         N'Clear monthly utility bill online before the due date',         2, 1),
    (N'Clean study desk',             N'Organize notebooks, cables, and declutter workspace',           3, 1),

    -- Work (CategoryID = 2)
    (N'Prepare sprint status report', N'Summarize completed tasks and blockers for weekly standup',     4, 2),
    (N'Review pull requests',         N'Check teammates code changes and leave review comments',        1, 2),
    (N'Update API documentation',     N'Add request and response payload examples for new endpoints',   2, 2),

    -- Learning (CategoryID = 3)
    (N'Practice SQL joins',           N'Write INNER, LEFT, and RIGHT JOIN queries in SSMS',             3, 3),
    (N'Build REST API endpoints',     N'Create CRUD routes and test payloads in Postman',               4, 3),
    (N'Read system design notes',     N'Review database indexing and normalization concepts',           1, 3),

    -- Shopping (CategoryID = 4)
    (N'Buy weekly groceries',         N'Pick up fresh vegetables, fruits, milk, and whole-grain bread', 2, 4),
    (N'Order USB-C hub',              N'Get a multi-port adapter with HDMI and USB 3.0 ports',          3, 4),
    (N'Restock coffee beans',         N'Buy medium-roast Arabica coffee beans and paper filters',       4, 4);
GO

-- Verify inserted rows
SELECT * FROM dbo.Users;
SELECT * FROM dbo.Categories;
SELECT * FROM dbo.Tasks;
GO