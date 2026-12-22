"use strict";

const bgBtn = document.getElementById("bg-btn");
const colourStatus = document.getElementById("colour-status");
const colours = ["lightblue", "honeydew", "lavender", "mistyrose", "lightgoldenrodyellow", "aliceblue"];
let currentIndex = 0;

bgBtn.addEventListener("click", () => {
    const nextColour = colours[currentIndex];
    document.body.style.backgroundColor = nextColour;
    colourStatus.textContent = `Current background: ${nextColour}`;
    console.log("Background colour set to:", nextColour);
    currentIndex = (currentIndex + 1) % colours.length;
});

