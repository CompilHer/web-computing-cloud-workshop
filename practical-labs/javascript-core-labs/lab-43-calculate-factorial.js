"use strict";

const number = 5;
let factorial = 1;

for (let i = 1; i <= number; i++) {
    factorial *= i;
}

console.log(`Factorial of ${number} (${number}!) = ${factorial}`);
