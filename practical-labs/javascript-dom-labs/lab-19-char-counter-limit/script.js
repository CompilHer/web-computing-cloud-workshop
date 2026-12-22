"use strict";

const MAX_LENGTH = 100;
const bioInput = document.getElementById("bio-input");
const remainingCount = document.getElementById("remaining-count");

bioInput.addEventListener("input", () => {
    const remaining = MAX_LENGTH - bioInput.value.length;
    remainingCount.textContent = `Remaining characters: ${remaining}`;
    console.log(`Used: ${bioInput.value.length}, Remaining: ${remaining}`);
});

