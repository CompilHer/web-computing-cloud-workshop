"use strict";

const storedUsername = "aniket_it04";
const storedPassword = "SecurePassword@2026";

const enteredUsername = "aniket_it04";
const enteredPassword = "SecurePassword@2026";

if (enteredUsername === storedUsername && enteredPassword === storedPassword) {
    console.log("Login successful! Welcome back.");
} else {
    console.log("Invalid credentials. Please try again.");
}
