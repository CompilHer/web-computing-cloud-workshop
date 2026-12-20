# Module 05: JavaScript Fundamentals, DOM & Fetch API

Hands-on browser and Node.js practice files covering JavaScript syntax, DOM manipulation, event handling, asynchronous API requests, control flow, loops, and exception handling.

---

## 1. Practice Files

| # | File | Environment | Concepts Demonstrated |
| :--- | :--- | :--- | :--- |
| 1 | [`01-js-intro-console.html`](./01-js-intro-console.html) | Browser | Inline `<script>` execution, `const` declarations, and browser DevTools logging (`console.log`, `console.info`, `console.table`). |
| 2 | [`02-dom-selectors-and-events.html`](./02-dom-selectors-and-events.html) | Browser | `getElementById`, `querySelectorAll`, `mouseover`/`mouseout` events with `innerHTML` updates, `.forEach()` inline style updates (`el.style`), `addEventListener("click")`, and dynamic node removal (`element.remove()`). |
| 3 | [`03-fetch-api-random-user.html`](./03-fetch-api-random-user.html) | Browser | Asynchronous HTTP `GET` request with `fetch()`, Promise chaining (`.then()`, `.catch()`, `.finally()`), response status validation, JSON parsing, and template literals. |
| 4 | [`04-strings-arrays-functions.js`](./04-strings-arrays-functions.js) | Node.js | String properties and methods (`.length`, indexing, `.toUpperCase()`, `.toLowerCase()`), array indexing and mutation, and reusable functions with return values. |
| 5 | [`05-control-flow-loops-errors.js`](./05-control-flow-loops-errors.js) | Node.js | Block scope (`let`/`const`), `if`/`else if`/`else`, nested conditionals, `switch`, logical operators (`&&`, `&#124;&#124;`, `!`), `for` loops with `continue`, and `try`/`catch`/`throw new Error()`. |

---

## 2. How to Run

### Browser Files (`.html`)
Open `01-js-intro-console.html`, `02-dom-selectors-and-events.html`, or `03-fetch-api-random-user.html` in a browser (or via VS Code Live Server). Open DevTools (`F12`) to inspect console logs and network requests.

### Node.js Scripts (`.js`)
Run directly from a terminal inside this folder:
```bash
node 04-strings-arrays-functions.js
node 05-control-flow-loops-errors.js
```

---

## 3. Output Screenshots
- ![DOM Selectors and Event Handling](./assets/screenshots/02-dom-events.png)
- ![Fetch API Random User Output](./assets/screenshots/03-fetch-api.png)
- ![Node.js Core Fundamentals Output](./assets/screenshots/05-node-fundamentals.png)