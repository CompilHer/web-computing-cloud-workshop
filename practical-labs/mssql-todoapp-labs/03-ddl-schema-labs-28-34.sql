-- 03. Data Definition Language (DDL) Schema Change Labs (Labs 28–34)

USE [TodoAppDB];
GO

-- Lab 28: Add a nullable PhoneNumber column to dbo.Users
ALTER TABLE dbo.Users
ADD PhoneNumber NVARCHAR(20) NULL;
GO

-- Lab 29: Add a CHECK constraint rejecting empty CategoryName strings
ALTER TABLE dbo.Categories
ADD CONSTRAINT CK_Categories_CategoryName_NotEmpty
    CHECK (LEN(CategoryName) > 0);
GO

-- Lab 30: Widen dbo.Tasks.Title from NVARCHAR(150) to NVARCHAR(200)
ALTER TABLE dbo.Tasks
ALTER COLUMN Title NVARCHAR(200) NOT NULL;
GO

-- Lab 31: Create a non-clustered index on dbo.Tasks(DueDate)
CREATE INDEX IX_Tasks_DueDate
ON dbo.Tasks (DueDate);
GO

-- Lab 32: Create dbo.TaskComments with FK to dbo.Tasks and insert a sample comment
CREATE TABLE dbo.TaskComments
(
    CommentID   INT IDENTITY(1, 1) CONSTRAINT PK_TaskComments PRIMARY KEY,
    TaskID      INT           NOT NULL,
    CommentText NVARCHAR(500) NOT NULL,
    CreatedAt   DATETIME2     CONSTRAINT DF_TaskComments_CreatedAt DEFAULT GETDATE(),
    CONSTRAINT FK_TaskComments_Tasks
        FOREIGN KEY (TaskID) REFERENCES dbo.Tasks(TaskID)
);
GO

-- Dynamically pick an existing TaskID (safe even after Lab 27 deletes TaskID = 1)
DECLARE @ExistingTaskID INT;
SELECT TOP (1) @ExistingTaskID = TaskID
FROM dbo.Tasks
ORDER BY TaskID ASC;

INSERT INTO dbo.TaskComments (TaskID, CommentText)
VALUES (@ExistingTaskID, N'Verified schema and foreign key relationship.');

SELECT * FROM dbo.TaskComments;
GO

-- Lab 33: Drop the PhoneNumber column added in Lab 28
ALTER TABLE dbo.Users
DROP COLUMN PhoneNumber;
GO

-- Lab 34: Drop dbo.TaskComments and document foreign-key dependency behavior
DROP TABLE dbo.TaskComments;
GO

/*
Lab 34 Analysis — Why `DROP TABLE dbo.Categories;` Fails Without Removing Dependencies First:
Executing `DROP TABLE dbo.Categories;` while `dbo.Tasks` still enforces
`FK_Tasks_Categories` raises an error:
  "Could not drop object 'dbo.Categories' because it is referenced by a FOREIGN KEY constraint."

To drop `dbo.Categories` safely, either:
  1. Drop the referencing constraint first:
       ALTER TABLE dbo.Tasks DROP CONSTRAINT FK_Tasks_Categories;
  2. Or drop the child table (`dbo.Tasks`) before dropping the parent table (`dbo.Categories`).
*/