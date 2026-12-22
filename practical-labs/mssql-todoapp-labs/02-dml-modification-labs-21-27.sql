-- 02. Data Manipulation Language (DML) Practical Labs (Labs 21–27)

USE [TodoAppDB];
GO

-- Lab 21: Insert a new user (CreatedAt populated via default constraint)
INSERT INTO dbo.Users (FullName, Email, PasswordHash)
VALUES (
    N'Aniket Aragkar',
    N'aniket.aragkar@example.com',
    N'$2b$12$placeholderHashForAniketAragkar0000000000000000'
);
GO

-- Lab 22: Look up the newly created UserID and insert a task for that user
DECLARE @NewUserID INT;

SELECT @NewUserID = UserID
FROM dbo.Users
WHERE Email = N'aniket.aragkar@example.com';

SELECT @NewUserID AS AssignedUserID;

INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate)
VALUES (
    N'Complete TodoAppDB practical labs',
    N'Verify DQL, DML, and DDL scripts in SSMS.',
    @NewUserID,
    3,
    N'Pending',
    '2026-12-28'
);
GO

-- Lab 23: Insert multiple categories in a single INSERT statement
INSERT INTO dbo.Categories (CategoryName)
VALUES
    (N'Health'),
    (N'Finance');
GO

-- Lab 24: Update a single task's status from Pending to In Progress
-- Preview target row first
SELECT TaskID, Title, Status
FROM dbo.Tasks
WHERE TaskID = 3;

UPDATE dbo.Tasks
SET Status = N'In Progress'
WHERE TaskID = 3;
GO

-- Lab 25: Push due dates back by 7 days for CategoryID = 1 (skipping NULL dates)
-- Preview target rows first
SELECT TaskID, Title, CategoryID, DueDate
FROM dbo.Tasks
WHERE CategoryID = 1 AND DueDate IS NOT NULL;

UPDATE dbo.Tasks
SET DueDate = DATEADD(DAY, 7, DueDate)
WHERE CategoryID = 1 AND DueDate IS NOT NULL;
GO

-- Lab 26: Preview rows before deleting (Completed tasks due before 2026-12-10)
SELECT *
FROM dbo.Tasks
WHERE Status = N'Completed'
  AND DueDate < '2026-12-10';
GO

-- Lab 27: Delete rows matching the confirmed Lab 26 condition and verify 0 rows remain
DELETE FROM dbo.Tasks
WHERE Status = N'Completed'
  AND DueDate < '2026-12-10';

-- Re-run verification query (expected: 0 rows)
SELECT *
FROM dbo.Tasks
WHERE Status = N'Completed'
  AND DueDate < '2026-12-10';
GO