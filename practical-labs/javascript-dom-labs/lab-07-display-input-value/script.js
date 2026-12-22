"use strict";

const userInput = document.getElementById("user-input");
const displayBtn = document.getElementById("display-btn");
const displayOutput = document.getElementById("display-output");

displayBtn.addEventListener("click", () => {
    const enteredText = userInput.value.trim();
    displayOutput.textContent = enteredText
        ? `You entered: ${enteredText}`
        : "Please enter some text first.";
    console.log("Displayed input value:", enteredText);
});

