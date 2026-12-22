"use strict";

const sampleText = document.getElementById("sample-text");
const redBtn = document.getElementById("red-btn");
const greenBtn = document.getElementById("green-btn");
const blueBtn = document.getElementById("blue-btn");

redBtn.addEventListener("click", () => {
    sampleText.style.color = "crimson";
    console.log("Text colour changed to crimson");
});

greenBtn.addEventListener("click", () => {
    sampleText.style.color = "seagreen";
    console.log("Text colour changed to seagreen");
});

blueBtn.addEventListener("click", () => {
    sampleText.style.color = "royalblue";
    console.log("Text colour changed to royalblue");
});

