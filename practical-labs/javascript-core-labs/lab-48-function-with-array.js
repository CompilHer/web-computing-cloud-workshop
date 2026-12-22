"use strict";

function calculateTotal(values) {
    let total = 0;
    for (let i = 0; i < values.length; i++) {
        total += values[i];
    }
    return total;
}

const scoresA = [10, 20, 30, 40];
const scoresB = [15, 25, 35, 45, 55];

console.log(`Total of [${scoresA.join(", ")}] = ${calculateTotal(scoresA)}`);
console.log(`Total of [${scoresB.join(", ")}] = ${calculateTotal(scoresB)}`);
