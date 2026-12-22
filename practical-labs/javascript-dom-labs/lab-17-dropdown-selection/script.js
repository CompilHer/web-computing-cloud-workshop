"use strict";

const languageSelect = document.getElementById("language-select");
const selectedOutput = document.getElementById("selected-output");

languageSelect.addEventListener("change", () => {
    const selectedLanguage = languageSelect.value;
    selectedOutput.textContent = selectedLanguage
        ? `Selected language: ${selectedLanguage}`
        : "Selected language: None";
    console.log("Dropdown changed to:", selectedLanguage || "None");
});

