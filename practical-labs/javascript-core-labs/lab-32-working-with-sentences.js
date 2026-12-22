"use strict";

const rawSentence = "   JavaScript makes backend and frontend development fun.   ";
const trimmedSentence = rawSentence.trim();
const replacedSentence = trimmedSentence.replace("fun", "powerful");

console.log(`Original Sentence : "${rawSentence}"`);
console.log(`Contains "backend": ${trimmedSentence.includes("backend")}`);
console.log(`Replaced Sentence : "${replacedSentence}"`);
console.log(`Trimmed Sentence  : "${trimmedSentence}"`);
console.log(`Uppercase         : "${trimmedSentence.toUpperCase()}"`);
