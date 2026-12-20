-- 01. SQL Server Environment, System Functions & Unicode Strings

-- Inspect current authenticated Windows / SQL login
SELECT SYSTEM_USER AS LoginUser;

-- Standard VARCHAR literal vs. Unicode NVARCHAR literal (N prefix)
SELECT 'Hello, World!'  AS AsciiGreeting;
SELECT N'Hello, World!' AS UnicodeGreeting;

-- Non-ASCII (Devanagari) comparison:
-- Without the N prefix, characters may convert to '?' depending on collation
SELECT 'नमस्कार'  AS WithoutUnicodePrefix;
SELECT N'नमस्कार' AS WithUnicodePrefix;
SELECT N'अनिकेत'  AS UnicodeName;

-- Dynamic string concatenation with system metadata
SELECT 'Hello, ' + SYSTEM_USER + '! Connected to SQL Server.' AS WelcomeMessage;

-- Inspect SQL Server instance version, active database, and login
SELECT
    @@VERSION   AS SqlServerVersion,
    DB_NAME()   AS CurrentDatabase,
    SYSTEM_USER AS ActiveLogin;