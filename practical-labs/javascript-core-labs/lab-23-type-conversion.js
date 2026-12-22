"use strict";

const numericString = "25";
console.log(`Original value: "${numericString}" (type: ${typeof numericString})`);

const convertedNumber = Number(numericString);
const sumResult = convertedNumber + 10;
console.log(`After Number() + 10: ${sumResult} (type: ${typeof sumResult})`);

const rawNumber = 108;
const convertedString = String(rawNumber);
console.log(`Number to String: "${convertedString}" (type: ${typeof convertedString})`);
