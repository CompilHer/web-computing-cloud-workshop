"use strict";

const a = 42;
const b = 87;
const c = 63;

console.log(`Numbers: a=${a}, b=${b}, c=${c}`);

if (a === b && b === c) {
    console.log("All three numbers are equal.");
} else if (a >= b && a >= c) {
    console.log(`Largest number is: ${a}`);
} else if (b >= a && b >= c) {
    console.log(`Largest number is: ${b}`);
} else {
    console.log(`Largest number is: ${c}`);
}
