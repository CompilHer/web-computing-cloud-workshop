"use strict";

const numbers = [45, 12, 89, 34, 67, 23];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

console.log("Original Array  :", numbers);
console.log("Ascending Order :", ascending);
console.log("Descending Order:", descending);
console.log("Index of 34     :", numbers.indexOf(34));
console.log("Includes 89?    :", numbers.includes(89));
console.log("Total Elements  :", numbers.length);
