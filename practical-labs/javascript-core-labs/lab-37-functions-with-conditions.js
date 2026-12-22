"use strict";

function checkEligibility(age) {
    if (age >= 18) {
        return "Eligible";
    }
    return "Not Eligible";
}

console.log("Age 15 ->", checkEligibility(15));
console.log("Age 18 ->", checkEligibility(18));
console.log("Age 22 ->", checkEligibility(22));
