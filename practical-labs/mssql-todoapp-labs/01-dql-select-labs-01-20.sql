-- 01. Data Query Language (DQL) Practical Labs (Labs 01–20)

USE [TodoAppDB];
GO

-- Lab 01: List all users
SELECT *
FROM dbo.Users;

-- Lab 02: List specific columns (FullName and Email)
SELECT FullName, Email
FROM dbo.Users;

-- Lab 03: List categories alphabetically
SELECT *
FROM dbo.Categories
ORDER BY CategoryName ASC;

-- Lab 04: Filter tasks by status - Pending
SELECT *
FROM dbo.Tasks
WHERE Status = N'Pending';

-- Lab 05: Filter tasks by status - Completed
SELECT *
FROM dbo.Tasks
WHERE Status = N'Completed';

-- Lab 06: Sort tasks by due date, earliest first
SELECT Title, Status, DueDate
FROM dbo.Tasks
ORDER BY DueDate ASC;

-- Lab 07: Sort tasks by due date, latest first
SELECT Title, Status, DueDate
FROM dbo.Tasks
ORDER BY DueDate DESC;

-- Lab 08: Find users whose FullName starts with 'A'
SELECT *
FROM dbo.Users
WHERE FullName LIKE N'A%';

-- Lab 09: Find tasks with no due date
SELECT *
FROM dbo.Tasks
WHERE DueDate IS NULL;

-- Lab 10: Find tasks with a due date
SELECT *
FROM dbo.Tasks
WHERE DueDate IS NOT NULL;

-- Lab 11: Find tasks with no description
SELECT *
FROM dbo.Tasks
WHERE Description IS NULL;

-- Lab 12: List distinct task statuses in use
SELECT DISTINCT Status
FROM dbo.Tasks;

-- Lab 13: Count all tasks
SELECT COUNT(*) AS TotalTasks
FROM dbo.Tasks;

-- Lab 14: Count tasks per status
SELECT Status, COUNT(*) AS TaskCount
FROM dbo.Tasks
GROUP BY Status;

-- Lab 15: Count tasks per category with more than 2 tasks
SELECT CategoryID, COUNT(*) AS TaskCount
FROM dbo.Tasks
GROUP BY CategoryID
HAVING COUNT(*) > 2;

-- Lab 16: Show each task with its owner's name
SELECT
    t.Title,
    u.FullName
FROM dbo.Tasks AS t
INNER JOIN dbo.Users AS u
    ON u.UserID = t.UserID;

-- Lab 17: Show each task with its owner and category
SELECT
    t.Title,
    u.FullName,
    c.CategoryName
FROM dbo.Tasks AS t
INNER JOIN dbo.Users AS u
    ON u.UserID = t.UserID
INNER JOIN dbo.Categories AS c
    ON c.CategoryID = t.CategoryID;

-- Lab 18: List the five earliest due tasks
SELECT TOP (5)
    Title,
    DueDate
FROM dbo.Tasks
ORDER BY DueDate ASC;

-- Lab 19: Label each task's urgency using CASE
SELECT
    Title,
    DueDate,
    CASE
        WHEN DueDate < CAST(GETDATE() AS DATE) AND Status <> N'Completed' THEN N'Overdue'
        WHEN Status = N'Completed' THEN N'Done'
        ELSE N'On Track'
    END AS Urgency
FROM dbo.Tasks;

-- Lab 20: Find users who have completed at least one task
SELECT FullName
FROM dbo.Users
WHERE UserID IN (
    SELECT UserID
    FROM dbo.Tasks
    WHERE Status = N'Completed'
);
GO