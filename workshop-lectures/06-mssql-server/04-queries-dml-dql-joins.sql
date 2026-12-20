-- 04. DQL, DML Updates, Aggregations & SQL Joins

USE [TodoAppDB];
GO

-- 1. Filtered SELECT Queries
SELECT * FROM dbo.Users WHERE UserID = 1;
SELECT * FROM dbo.Users WHERE FullName = N'Priya Nair';

-- 2. Sorting with ORDER BY
SELECT * FROM dbo.Users ORDER BY FullName DESC;
SELECT FullName, Email FROM dbo.Users ORDER BY FullName ASC;

-- 3. Updating Due Dates on Tasks (DML — UPDATE)
UPDATE dbo.Tasks SET DueDate = '2026-12-30' WHERE TaskID = 1;
UPDATE dbo.Tasks SET DueDate = '2026-12-31' WHERE TaskID = 2;
UPDATE dbo.Tasks SET DueDate = '2026-12-20' WHERE TaskID = 4;
UPDATE dbo.Tasks SET DueDate = '2026-12-29' WHERE TaskID = 7;

-- 4. Updating Task Statuses (validated against CK_Tasks_Status)
UPDATE dbo.Tasks SET Status = N'Completed'   WHERE TaskID IN (1, 2, 4);
UPDATE dbo.Tasks SET Status = N'In Progress' WHERE TaskID = 7;

-- 5. Aggregate Functions (COUNT & GROUP BY)
SELECT COUNT(*) AS TotalTasks FROM dbo.Tasks;

SELECT COUNT(*) AS CompletedTasks
FROM dbo.Tasks
WHERE Status = N'Completed';

SELECT CategoryID, COUNT(*) AS TasksPerCategory
FROM dbo.Tasks
GROUP BY CategoryID;

-- 6. INNER JOIN: Tasks with Assigned User Details
SELECT
    t.TaskID,
    t.Title,
    t.Status,
    u.UserID,
    u.FullName
FROM dbo.Tasks AS t
INNER JOIN dbo.Users AS u
    ON t.UserID = u.UserID
ORDER BY t.TaskID;

-- 7. LEFT JOIN: All Tasks with Optional Category Name
SELECT
    t.TaskID,
    t.Title,
    t.DueDate,
    c.CategoryID,
    c.CategoryName
FROM dbo.Tasks AS t
LEFT JOIN dbo.Categories AS c
    ON t.CategoryID = c.CategoryID
ORDER BY t.TaskID;