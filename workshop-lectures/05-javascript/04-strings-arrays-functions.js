"use strict";

// ==========================================
// 1. STRINGS & STRING METHODS
// ==========================================
console.log("=== 1. Strings ===");

const firstName = "Aniket";
console.log("String:", firstName);
console.log("Length:", firstName.length);
console.log("Character at index 3:", firstName[3]);
console.log("Uppercase:", firstName.toUpperCase());
console.log("Lowercase:", firstName.toLowerCase());

// ==========================================
// 2. ARRAYS & ELEMENT MUTATION
// ==========================================
console.log("\n=== 2. Arrays ===");

const cities = ["Mumbai", "Pune", "Nashik"];
console.log("Initial cities:", cities);

cities[2] = "Nagpur";
cities.push("Navi Mumbai");
console.log("Updated cities:", cities);
console.log("Total cities:", cities.length);

// ==========================================
// 3. FUNCTIONS (VOID & RETURN VALUES)
// ==========================================
console.log("\n=== 3. Functions ===");

function greet(studentName) {
    console.log(`Hello, ${studentName}! Welcome to JavaScript fundamentals.`);
}

function add(num1, num2) {
    return num1 + num2;
}

greet(firstName);
const sumResult = add(12, 8);
console.log("add(12, 8) =", sumResult);