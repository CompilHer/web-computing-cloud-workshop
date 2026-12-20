"use strict";

// ==========================================
// 1. VARIABLES & BLOCK SCOPE
// ==========================================
console.log("=== 1. Block Scope ===");

const participant = "Aniket";
if (participant === "Aniket") {
    const surname = "Aragkar";
    console.log(`Inside block scope: ${participant} ${surname}`);
}
// Accessing `surname` outside the if-block would throw a ReferenceError

// ==========================================
// 2. IF / ELSE & GRADING SYSTEM
// ==========================================
console.log("\n=== 2. Conditionals (if / else if / else) ===");

const age = 20;
if (age > 16) {
    console.log("Access check: Eligible to enter");
} else {
    console.log("Access check: Not eligible to enter");
}

const marks = 92;
let grade;
if (marks > 90) {
    grade = "A";
} else if (marks >= 80) {
    grade = "B";
} else if (marks >= 70) {
    grade = "C";
} else {
    grade = "F";
}
console.log(`Marks: ${marks} -> Grade: ${grade}`);

// ==========================================
// 3. NESTED IF-ELSE
// ==========================================
console.log("\n=== 3. Nested Conditionals ===");

const username = "admin";
const pin = 1234;

if (username === "admin") {
    if (pin === 1234) {
        console.log("Authentication: Login Successful");
    } else {
        console.log("Authentication: Incorrect PIN");
    }
} else {
    console.log("Authentication: Unknown User");
}

// ==========================================
// 4. SWITCH STATEMENT
// ==========================================
console.log("\n=== 4. Switch Statement ===");

const weekdayCode = "Tue";
switch (weekdayCode) {
    case "Mon":
        console.log("Selected day: Monday");
        break;
    case "Tue":
        console.log("Selected day: Tuesday");
        break;
    case "Wed":
        console.log("Selected day: Wednesday");
        break;
    case "Thu":
        console.log("Selected day: Thursday");
        break;
    case "Fri":
        console.log("Selected day: Friday");
        break;
    case "Sat":
        console.log("Selected day: Saturday");
        break;
    case "Sun":
        console.log("Selected day: Sunday");
        break;
    default:
        console.log("Selected day: Invalid Input");
}

// ==========================================
// 5. LOGICAL OPERATORS (&&, ||, !)
// ==========================================
console.log("\n=== 5. Logical Operators ===");

const accountUser = "student04";
const accessCode = 4096;
if (accountUser === "student04" && accessCode === 4096) {
    console.log("AND (&&): Valid credentials");
}

const applicantAge = 20;
const isStudent = true;
if (applicantAge >= 60 || isStudent) {
    console.log("OR (||): Eligible for educational discount");
}

const isAvailable = false;
if (!isAvailable) {
    console.log("NOT (!): Item is currently unavailable");
}

// ==========================================
// 6. LOOPS & CONTINUE STATEMENT
// ==========================================
console.log("\n=== 6. For Loops ===");

const countUp = [];
for (let i = 1; i <= 10; i++) {
    countUp.push(i);
}
console.log("1 to 10:", countUp.join(", "));

const evenNumbers = [];
for (let i = 0; i <= 20; i += 2) {
    evenNumbers.push(i);
}
console.log("Even numbers (0-20):", evenNumbers.join(", "));

const countDown = [];
for (let i = 10; i >= 1; i--) {
    countDown.push(i);
}
console.log("Reverse (10 to 1):", countDown.join(", "));

let runningSum = 0;
for (let i = 1; i <= 10; i++) {
    runningSum += i;
}
console.log("Sum of 1..10:", runningSum);

const skippedList = [];
for (let i = 0; i < 10; i++) {
    if (i === 5 || i === 8) {
        continue;
    }
    skippedList.push(i);
}
console.log("0..9 skipping 5 and 8:", skippedList.join(", "));

// ==========================================
// 7. EXCEPTION HANDLING (TRY / CATCH / THROW)
// ==========================================
console.log("\n=== 7. Exception Handling ===");

// Example A: Catching a runtime ReferenceError
try {
    // Intentionally referencing an undeclared identifier
    console.log(undeclaredVariable);
} catch (error) {
    console.log(`Caught runtime error -> ${error.name}: ${error.message}`);
}

// Example B: Throwing and handling a custom Error
const uploadFilename = "notes.txt";
try {
    if (uploadFilename.endsWith(".txt")) {
        throw new Error(`Unsupported file format for "${uploadFilename}". Expected .json or .csv.`);
    }
    console.log("File accepted:", uploadFilename);
} catch (error) {
    console.log(`Caught custom error -> ${error.name}: ${error.message}`);
}