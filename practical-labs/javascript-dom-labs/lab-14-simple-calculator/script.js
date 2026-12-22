"use strict";

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("calc-result");

function readOperands() {
    if (num1Input.value === "" || num2Input.value === "") {
        resultDisplay.textContent = "Please enter both numbers.";
        return null;
    }
    return {
        a: Number(num1Input.value),
        b: Number(num2Input.value)
    };
}

document.getElementById("add-btn").addEventListener("click", () => {
    const operands = readOperands();
    if (!operands) return;
    const ans = operands.a + operands.b;
    resultDisplay.textContent = `Result: ${operands.a} + ${operands.b} = ${ans}`;
    console.log("Addition:", ans);
});

document.getElementById("sub-btn").addEventListener("click", () => {
    const operands = readOperands();
    if (!operands) return;
    const ans = operands.a - operands.b;
    resultDisplay.textContent = `Result: ${operands.a} - ${operands.b} = ${ans}`;
    console.log("Subtraction:", ans);
});

document.getElementById("mul-btn").addEventListener("click", () => {
    const operands = readOperands();
    if (!operands) return;
    const ans = operands.a * operands.b;
    resultDisplay.textContent = `Result: ${operands.a} * ${operands.b} = ${ans}`;
    console.log("Multiplication:", ans);
});

document.getElementById("div-btn").addEventListener("click", () => {
    const operands = readOperands();
    if (!operands) return;
    if (operands.b === 0) {
        resultDisplay.textContent = "Error: Division by zero is not allowed.";
        console.warn("Attempted division by zero.");
        return;
    }
    const ans = operands.a / operands.b;
    resultDisplay.textContent = `Result: ${operands.a} / ${operands.b} = ${ans}`;
    console.log("Division:", ans);
});

