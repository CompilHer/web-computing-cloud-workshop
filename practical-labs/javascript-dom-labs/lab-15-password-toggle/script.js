"use strict";

const passwordInput = document.getElementById("password-input");
const togglePwdBtn = document.getElementById("toggle-pwd-btn");

togglePwdBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePwdBtn.textContent = "Hide Password";
        console.log("Password visibility: shown");
    } else {
        passwordInput.type = "password";
        togglePwdBtn.textContent = "Show Password";
        console.log("Password visibility: hidden");
    }
});

