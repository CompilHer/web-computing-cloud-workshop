"use strict";

const form = document.querySelector("#registration-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const validationMsg = document.getElementById("validation-msg");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const passwordVal = passwordInput.value.trim();

    if (!nameVal || !emailVal || !passwordVal) {
        validationMsg.textContent = "Validation Error: Please fill in Name, Email, and Password.";
        validationMsg.className = "output error";
        console.log("Form submission blocked: missing required field(s).");
        return;
    }

    validationMsg.textContent = `Registration successful for ${nameVal} (${emailVal})!`;
    validationMsg.className = "output success";
    console.log("Form validated successfully:", { nameVal, emailVal });
});

