"use strict";

const dateBtn = document.getElementById("date-btn");
const dateOutput = document.getElementById("date-output");

dateBtn.addEventListener("click", () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    dateOutput.textContent = `Current Date: ${formattedDate}`;
    console.log("Displayed formatted date:", formattedDate);
});

