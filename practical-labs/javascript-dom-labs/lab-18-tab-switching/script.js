"use strict";

const tabs = [
    { button: document.getElementById("tab-home"), section: document.getElementById("section-home") },
    { button: document.getElementById("tab-about"), section: document.getElementById("section-about") },
    { button: document.getElementById("tab-contact"), section: document.getElementById("section-contact") }
];

function activateTab(selectedTab) {
    tabs.forEach((tab) => {
        tab.section.classList.add("hidden");
        tab.button.classList.remove("active");
    });

    selectedTab.section.classList.remove("hidden");
    selectedTab.button.classList.add("active");
    console.log("Activated tab:", selectedTab.button.textContent);
}

tabs.forEach((tab) => {
    tab.button.addEventListener("click", () => activateTab(tab));
});

