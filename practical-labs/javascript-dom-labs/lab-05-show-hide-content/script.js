"use strict";

const paragraph = document.getElementById("target-paragraph");
const showBtn = document.getElementById("show-btn");
const hideBtn = document.getElementById("hide-btn");

showBtn.addEventListener("click", () => {
    paragraph.style.display = "block";
    console.log("Paragraph visibility: block");
});

hideBtn.addEventListener("click", () => {
    paragraph.style.display = "none";
    console.log("Paragraph visibility: none");
});

