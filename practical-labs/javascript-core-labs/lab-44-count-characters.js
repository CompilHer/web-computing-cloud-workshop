"use strict";

const sentence = "Cloud computing and web development go hand in hand";
const targetLetter = "e";

let letterCount = 0;
let spaceCount = 0;

for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];
    if (ch.toLowerCase() === targetLetter.toLowerCase()) {
        letterCount++;
    }
    if (ch === " ") {
        spaceCount++;
    }
}

console.log(`Sentence           : "${sentence}"`);
console.log(`Total Characters   : ${sentence.length}`);
console.log(`Occurrences of '${targetLetter}' : ${letterCount}`);
console.log(`Total Spaces       : ${spaceCount}`);
