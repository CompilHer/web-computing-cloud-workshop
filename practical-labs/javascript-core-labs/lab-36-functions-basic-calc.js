"use strict";

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

console.log("add(24, 6)      =", add(24, 6));
console.log("subtract(24, 6) =", subtract(24, 6));
console.log("multiply(24, 6) =", multiply(24, 6));
console.log("divide(24, 6)   =", divide(24, 6));
