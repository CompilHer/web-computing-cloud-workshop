"use strict";

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const listItem = button.parentElement;
        console.log("Removing list item:", listItem.querySelector("span").textContent);
        listItem.remove();
    });
});

