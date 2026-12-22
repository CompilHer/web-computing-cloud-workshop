"use strict";

const paragraph = document.querySelector("#message");
const updateBtn = document.querySelector("#update-btn");

updateBtn.addEventListener("click", () => {
    paragraph.textContent = "The paragraph content has been updated dynamically using JavaScript!";
    console.log("Updated paragraph:", paragraph.textContent);
});

