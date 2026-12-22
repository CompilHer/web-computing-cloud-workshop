"use strict";

const sum = (a, b) => a + b;
const checkEvenOrOdd = (num) => (num % 2 === 0 ? "Even" : "Odd");
const greet = (name) => `Hello, ${name}! Welcome to Node.js.`;

console.log("sum(14, 16)         ->", sum(14, 16));
console.log("checkEvenOrOdd(19)  ->", checkEvenOrOdd(19));
console.log("checkEvenOrOdd(24)  ->", checkEvenOrOdd(24));
console.log("greet('Aniket')     ->", greet("Aniket"));
