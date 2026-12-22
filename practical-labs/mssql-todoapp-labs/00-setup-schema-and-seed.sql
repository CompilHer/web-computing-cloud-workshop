-- 00. TodoAppDB Schema Setup & Seed Data (Prerequisite for Labs 01–34)

/*
-- Optional clean reset: uncomment and run ONLY if rebuilding TodoAppDB from scratch
USE master;
GO
IF DB_ID(N'TodoAppDB') IS NOT NULL
BEGIN
    ALTER DATABASE [TodoAppDB] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE [TodoAppDB];
END
GO
*/

IF DB_ID(N'TodoAppDB') IS NULL
BEGIN
    CREATE DATABASE [TodoAppDB];
END
GO

USE [TodoAppDB];
GO

-- 1. Users Table
CREATE TABLE dbo.Users
(
    UserID       INT IDENTITY(1, 1) CONSTRAINT PK_Users PRIMARY KEY,
    FullName     NVARCHAR(100) NOT NULL,
    Email        NVARCHAR(150) NOT NULL,
    PasswordHash NVARCHAR(255) NOT NULL,
    CreatedAt    DATETIME2     CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
    CONSTRAINT UQ_Users_Email UNIQUE (Email)
);
GO

-- 2. Categories Table
CREATE TABLE dbo.Categories
(
    CategoryID   INT IDENTITY(1, 1) CONSTRAINT PK_Categories PRIMARY KEY,
    CategoryName NVARCHAR(50) NOT NULL,
    CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName)
);
GO

-- 3. Tasks Table
CREATE TABLE dbo.Tasks
(
    TaskID      INT IDENTITY(1, 1) CONSTRAINT PK_Tasks PRIMARY KEY,
    Title       NVARCHAR(150) NOT NULL,
    Description NVARCHAR(500) NULL,
    UserID      INT           NOT NULL,
    CategoryID  INT           NULL,
    Status      NVARCHAR(20)  CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',
    DueDate     DATE          NULL,
    CreatedAt   DATETIME2     CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),
    CONSTRAINT FK_Tasks_Users      FOREIGN KEY (UserID)     REFERENCES dbo.Users(UserID),
    CONSTRAINT FK_Tasks_Categories FOREIGN KEY (CategoryID) REFERENCES dbo.Categories(CategoryID),
    CONSTRAINT CK_Tasks_Status     CHECK (Status IN (N'Pending', N'In Progress', N'Completed'))
);
GO

-- Seed Users (placeholder hashes only)
INSERT INTO dbo.Users (FullName, Email, PasswordHash) VALUES
    (N'Amit Kumar',   N'amit.kumar@example.com',   N'$2b$12$placeholderHashForAmitKumar000000000000000000'),
    (N'Aditi Sharma', N'aditi.sharma@example.com', N'$2b$12$placeholderHashForAditiSharma0000000000000000'),
    (N'Rohan Mehta',  N'rohan.mehta@example.com',  N'$2b$12$placeholderHashForRohanMehta00000000000000000');
GO

-- Seed Categories
INSERT INTO dbo.Categories (CategoryName) VALUES
    (N'Personal'),
    (N'Work'),
    (N'Learning'),
    (N'Shopping');
GO

-- Seed Tasks (3 users x 4 categories = 12 tasks)
INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate) VALUES
    -- Amit Kumar (UserID = 1)
    (N'Book annual health checkup',     N'Visit the doctor for a yearly check-up.',                 1, 1, N'Completed',   '2026-12-05'),
    (N'Submit weekly timesheet',        N'Fill in work hours for the week and submit it.',          1, 2, N'In Progress', '2026-12-18'),
    (N'Practice SQL joins',             N'Redo the join examples from today''s class.',             1, 3, N'Pending',     '2026-12-22'),
    (N'Buy a new laptop charger',       NULL,                                                       1, 4, N'Completed',   '2026-12-10'),

    -- Aditi Sharma (UserID = 2)
    (N'Plan weekend trip',              N'Decide where to go and what to pack.',                    2, 1, N'Pending',     NULL),
    (N'Reply to pending emails',        N'Reply to messages that are still waiting for a response.',2, 2, N'Completed',   '2026-12-11'),
    (N'Practice basic SELECT queries',  N'Try SELECT, WHERE, and ORDER BY on the sample tables.',   2, 3, N'In Progress', '2026-12-30'),
    (N'Buy a desk lamp',                N'Need better light for studying at night.',                2, 4, N'Pending',     '2027-01-05'),

    -- Rohan Mehta (UserID = 3)
    (N'Renew passport',                 N'Collect documents and submit the renewal form.',          3, 1, N'Pending',     '2027-01-15'),
    (N'Prepare slides for team meeting',N'Make a short slide deck about this week''s work.',        3, 2, N'In Progress', '2026-12-19'),
    (N'Read first chapter on databases',N'Learn what a database is and why it is used.',            3, 3, N'Completed',   '2026-12-08'),
    (N'Buy grocery items',              N'Weekly grocery shopping for the house.',                  3, 4, N'Pending',     NULL);
GO

-- Verification: expect 12 rows (1 task per user per category)
SELECT
    u.FullName,
    c.CategoryName,
    COUNT(*) AS TaskCount
FROM dbo.Tasks AS t
INNER JOIN dbo.Users AS u      ON u.UserID = t.UserID
INNER JOIN dbo.Categories AS c ON c.CategoryID = t.CategoryID
GROUP BY u.FullName, c.CategoryName
ORDER BY u.FullName, c.CategoryName;
GO