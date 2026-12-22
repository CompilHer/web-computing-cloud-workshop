"use strict";

const messageBox = document.getElementById("message-box");
const charCount = document.getElementById("char-count");

messageBox.addEventListener("input", () => {
    const count = messageBox.value.length;
    charCount.textContent = `Characters entered: ${count}`;
    console.log("Current character count:", count);
});

