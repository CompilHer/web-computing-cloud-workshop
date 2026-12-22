"use strict";

const value = 124;

if (value > 0) {
    console.log(`${value} is Positive.`);
} else if (value < 0) {
    console.log(`${value} is Negative.`);
} else {
    console.log(`${value} is Zero.`);
}

console.log(value % 2 === 0 ? `${value} is Even.` : `${value} is Odd.`);
console.log(value > 100 ? `${value} is greater than 100.` : `${value} is not greater than 100.`);
