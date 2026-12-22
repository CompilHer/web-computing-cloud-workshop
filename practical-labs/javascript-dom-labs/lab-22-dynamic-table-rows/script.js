"use strict";

const nameInput = document.getElementById("person-name");
const ageInput = document.getElementById("person-age");
const addRowBtn = document.getElementById("add-row-btn");
const tableBody = document.getElementById("people-table-body");

addRowBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();

    if (!name || !age) {
        console.warn("Both Name and Age are required to add a row.");
        return;
    }

    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const ageCell = document.createElement("td");

    nameCell.textContent = name;
    ageCell.textContent = age;

    row.appendChild(nameCell);
    row.appendChild(ageCell);
    tableBody.appendChild(row);

    console.log("Added row:", { name, age });
    nameInput.value = "";
    ageInput.value = "";
    nameInput.focus();
});

