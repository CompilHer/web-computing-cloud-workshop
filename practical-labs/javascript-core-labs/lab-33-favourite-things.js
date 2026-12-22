"use strict";

const favouriteLanguages = ["Kotlin", "JavaScript", "SQL", "C++", "Python"];

console.log("Initial Array   :", favouriteLanguages);
console.log("First Element   :", favouriteLanguages[0]);
console.log("Last Element    :", favouriteLanguages[favouriteLanguages.length - 1]);
console.log("Total Elements  :", favouriteLanguages.length);

favouriteLanguages[3] = "TypeScript";
favouriteLanguages.push("Go");

console.log("Updated Array   :", favouriteLanguages);
