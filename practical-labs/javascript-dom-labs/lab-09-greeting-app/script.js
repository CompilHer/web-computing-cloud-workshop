"use strict";

const nameInput = document.getElementById("name-input");
const greetBtn = document.getElementById("greet-btn");
const greetingOutput = document.getElementById("greeting-output");

greetBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    if (!name) {
        greetingOutput.textContent = "Please enter your name first.";
        return;
    }
    greetingOutput.textContent = `Hello, ${name}! Welcome to JavaScript DOM Practice.`;
    console.log("Greeting generated for:", name);
});

