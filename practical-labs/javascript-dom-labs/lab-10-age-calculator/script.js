"use strict";

const birthYearInput = document.getElementById("birth-year");
const calcAgeBtn = document.getElementById("calc-age-btn");
const ageOutput = document.getElementById("age-output");

calcAgeBtn.addEventListener("click", () => {
    const birthYear = Number(birthYearInput.value);
    const currentYear = new Date().getFullYear();

    if (!birthYearInput.value || Number.isNaN(birthYear) || birthYear < 1900 || birthYear > currentYear) {
        ageOutput.textContent = `Please enter a valid birth year between 1900 and ${currentYear}.`;
        return;
    }

    const approximateAge = currentYear - birthYear;
    ageOutput.textContent = `Your approximate age in ${currentYear} is ${approximateAge} years.`;
    console.log(`Birth year: ${birthYear}, Calculated age: ${approximateAge}`);
});

