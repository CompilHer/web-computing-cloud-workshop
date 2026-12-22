"use strict";

const itemInput = document.getElementById("item-input");
const addItemBtn = document.getElementById("add-item-btn");
const itemList = document.getElementById("item-list");

addItemBtn.addEventListener("click", () => {
    const itemText = itemInput.value.trim();
    if (!itemText) {
        return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = itemText;
    itemList.appendChild(listItem);

    console.log("Added item:", itemText);
    itemInput.value = "";
    itemInput.focus();
});

