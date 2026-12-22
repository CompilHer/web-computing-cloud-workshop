"use strict";

const counterDisplay = document.getElementById("counter-display");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const resetBtn = document.getElementById("reset-btn");

let count = 0;

function renderCount() {
    counterDisplay.textContent = `Current Count: ${count}`;
    console.log("Counter value:", count);
}

incrementBtn.addEventListener("click", () => {
    count += 1;
    renderCount();
});

decrementBtn.addEventListener("click", () => {
    count -= 1;
    renderCount();
});

resetBtn.addEventListener("click", () => {
    count = 0;
    renderCount();
});

