"use strict";

const oneToTwenty = [];
for (let i = 1; i <= 20; i++) {
    oneToTwenty.push(i);
}
console.log("1 to 20:", oneToTwenty.join(", "));

const evenNumbers = [];
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        evenNumbers.push(i);
    }
}
console.log("Even numbers (1 to 50):", evenNumbers.join(", "));

let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Sum of numbers from 1 to 100:", sum);
