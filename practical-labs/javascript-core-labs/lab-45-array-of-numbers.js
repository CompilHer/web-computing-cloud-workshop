"use strict";

const numbers = [14, 27, 35, 8, 92, 46, 61, 19, 73, 55];

let sum = 0;
let largest = numbers[0];

console.log("Array Elements:");
for (let i = 0; i < numbers.length; i++) {
    console.log(`  [${i}] = ${numbers[i]}`);
    sum += numbers[i];
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

const average = sum / numbers.length;
console.log(`Sum     : ${sum}`);
console.log(`Average : ${average.toFixed(2)}`);
console.log(`Largest : ${largest}`);
