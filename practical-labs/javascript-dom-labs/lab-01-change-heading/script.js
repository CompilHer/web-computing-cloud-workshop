"use strict";

const heading = document.getElementById("main-heading");
const changeBtn = document.getElementById("change-btn");

changeBtn.addEventListener("click", () => {
    heading.textContent = "Hello World!";
    console.log("Heading updated to:", heading.textContent);
});

