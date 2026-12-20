-- 02. TodoAppDB Database & Table Schema (DDL)

/*
-- Reset database cleanly if rebuilding from scratch
USE master;
GO
IF DB_ID(N'TodoAppDB') IS NOT NULL
BEGIN
    ALTER DATABASE [TodoAppDB] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE [TodoAppDB];
END
GO
*/

-- Create database if it does not already exist
IF DB_ID(N'TodoAppDB') IS NULL
BEGIN
    CREATE DATABASE [TodoAppDB];
END
GO

USE [TodoAppDB];
GO

-- 1. Users Table
CREATE TABLE dbo.Users (
    UserID    INT IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
    FullName  NVARCHAR(100) NOT NULL,
    Email     NVARCHAR(150) NOT NULL,
    CreatedAt DATETIME2     CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
    CONSTRAINT UQ_Users_Email UNIQUE (Email)
);
GO

-- 2. Categories Table
CREATE TABLE dbo.Categories (
    CategoryID   INT IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
    CategoryName NVARCHAR(50) NOT NULL,
    CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName)
);
GO

-- 3. Tasks Table
CREATE TABLE dbo.Tasks (
    TaskID      INT IDENTITY(1,1) CONSTRAINT PK_Tasks PRIMARY KEY,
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