# Practical Lab: JavaScript DOM Manipulation & Interaction (Labs 01–20 & 22)

21 interactive browser labs demonstrating DOM selection, event handling (`click`, `input`, `change`, `submit`), styling, dynamic element creation/removal, form validation, and date formatting. Each lab uses its own HTML file paired with an external `script.js` using `addEventListener()`.

> *Note: Lab numbering follows the official workshop lab sheet (`js-labs-1-25.pdf`), which numbers Dynamic Table Row Creation as **Lab 22** alongside Labs 1–20.*

---

## 1. Lab Index

Open [`index.html`](./index.html) in a browser (or via VS Code Live Server) to launch any lab directly:

| Lab | Folder | Topic & Core DOM APIs |
| :---: | :--- | :--- |
| 01 | [`lab-01-change-heading`](./lab-01-change-heading) | Change Heading Text (`getElementById`, `textContent`) |
| 02 | [`lab-02-change-paragraph`](./lab-02-change-paragraph) | Change Paragraph Content (`querySelector`, `click`) |
| 03 | [`lab-03-change-text-colour`](./lab-03-change-text-colour) | Change Text Colour (`style.color`, multiple listeners) |
| 04 | [`lab-04-change-bg-colour`](./lab-04-change-bg-colour) | Change Background Colour (`document.body.style.backgroundColor`) |
| 05 | [`lab-05-show-hide-content`](./lab-05-show-hide-content) | Show & Hide Content (`style.display = "block" / "none"`) |
| 06 | [`lab-06-toggle-visibility`](./lab-06-toggle-visibility) | Toggle Content Visibility (`if/else` state toggle) |
| 07 | [`lab-07-display-input-value`](./lab-07-display-input-value) | Display Input Value (`input.value`, `textContent`) |
| 08 | [`lab-08-character-counter`](./lab-08-character-counter) | Real-Time Character Counter (`input` event, `.value.length`) |
| 09 | [`lab-09-greeting-app`](./lab-09-greeting-app) | Simple Greeting Application (template literals) |
| 10 | [`lab-10-age-calculator`](./lab-10-age-calculator) | Simple Age Calculator (`Number()`, `new Date().getFullYear()`) |
| 11 | [`lab-11-add-list-items`](./lab-11-add-list-items) | Add Items to a List (`createElement("li")`, `appendChild()`) |
| 12 | [`lab-12-remove-list-items`](./lab-12-remove-list-items) | Remove Items from a List (`querySelectorAll`, `parentElement.remove()`) |
| 13 | [`lab-13-click-counter`](./lab-13-click-counter) | Button Click Counter (Increment, Decrement & Reset) |
| 14 | [`lab-14-simple-calculator`](./lab-14-simple-calculator) | Simple Calculator (4 operations + division-by-zero handling) |
| 15 | [`lab-15-password-toggle`](./lab-15-password-toggle) | Password Visibility Toggle (`input.type` switch) |
| 16 | [`lab-16-form-validation`](./lab-16-form-validation) | Form Validation (`submit`, `event.preventDefault()`) |
| 17 | [`lab-17-dropdown-selection`](./lab-17-dropdown-selection) | Dropdown Selection Display (`<select>`, `change` event) |
| 18 | [`lab-18-tab-switching`](./lab-18-tab-switching) | Tab-Based Content Switching (`classList.add` / `classList.remove`) |
| 19 | [`lab-19-char-counter-limit`](./lab-19-char-counter-limit) | Character Counter with 100-Char Limit (`maxlength`, remaining count) |
| 20 | [`lab-20-current-date`](./lab-20-current-date) | Display Current Date (`new Date().toLocaleDateString("en-IN")`) |
| 22 | [`lab-22-dynamic-table-rows`](./lab-22-dynamic-table-rows) | Dynamic Table Row Creation (`createElement("tr")`, `createElement("td")`) |

---

## 2. Verification Proofs

- ![DOM Labs Index Launcher](./assets/screenshots/01-dom-labs-index.png)
- ![Lab 22 Dynamic Table Row Creation](./assets/screenshots/02-lab-22-dynamic-table.png)