"use strict";

const toggleBtn = document.getElementById("toggle-btn");
const paragraph = document.getElementById("toggle-paragraph");

toggleBtn.addEventListener("click", () => {
    if (paragraph.style.display === "none") {
        paragraph.style.display = "block";
        toggleBtn.textContent = "Hide Content";
        console.log("Toggled paragraph to visible");
    } else {
        paragraph.style.display = "none";
        toggleBtn.textContent = "Show Content";
        console.log("Toggled paragraph to hidden");
    }
});

