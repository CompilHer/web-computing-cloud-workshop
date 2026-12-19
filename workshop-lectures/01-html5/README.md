# Module 01: HTML5 & Web Fundamentals

Hands-on practice files and reference notes covering core HTML5 markup, semantic page structure, embedded media, form controls, and foundational web protocols.

---

## 1. Practice Files

| # | File | Topics Covered |
| :--- | :--- | :--- |
| 1 | [`01-html-fundamentals.html`](./01-html-fundamentals.html) | Document structure, SVG favicon, hyperlinks, tables (`thead`, `tbody`, `caption`), unordered/ordered/description lists, `<div>` blocks, interactive vs. `disabled` buttons, and local/external `<iframe>` embeds (YouTube, Google Maps, live web app). |
| 2 | [`iframe_snippet.html`](./iframe_snippet.html) | Standalone local HTML document embedded via `<iframe>` inside `01-html-fundamentals.html`. |
| 3 | [`02-semantic-navigation.html`](./02-semantic-navigation.html) | Accessible navigation structure using semantic `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks. |
| 4 | [`03-semantic-layout-vs-div.html`](./03-semantic-layout-vs-div.html) | Structural comparison of semantic tags (`<section>`, `<article>`, `<aside>`) against generic `<div>` containers, plus decimal and hexadecimal HTML character entities. |
| 5 | [`04-multimedia-svg-video-audio.html`](./04-multimedia-svg-video-audio.html) | Scalable vector graphics (`.svg`), native HTML5 `<video>`, and native HTML5 `<audio>` playback with controls. |
| 6 | [`05-html5-forms-validation.html`](./05-html5-forms-validation.html) | HTML5 form inputs (`text`, `radio`, `email`, `password`, `number`, `tel`, `url`, `date`, `time`, `month`, `week`, `checkbox`, `<select>`/`<optgroup>`, `<textarea>`, `file`, `color`, `range`, `readonly`, `disabled`) and built-in validation attributes (`required`, `minlength`, `maxlength`, `min`, `max`). |

---

## 2. Core Web Concepts

### URL Structure, Domains & TLDs
```text
[https://www.example.co.in:443/courses/web?module=1#forms](https://www.example.co.in:443/courses/web?module=1#forms)
└──┬──┘ └───────┬───────┘ └┬┘ └─────┬────┘ └───┬───┘ └─┬─┘
Scheme       Domain       Port     Path      Query  Fragment
                └── TLD (.in / .co.in)
```
- **Domain Name:** Human-readable address mapped to an IP address via DNS.
- **Top-Level Domain (TLD):** The final segment of a domain name—generic (`.com`, `.org`, `.dev`) or country-code (`.in`, `.uk`).

### TLS Certificates, HTTPS & Browser Security
- **HTTPS** runs HTTP over **TLS (Transport Layer Security)** to provide encryption in transit, integrity against tampering, and server identity verification via Certificate Authorities.
- Modern browsers enforce mixed-content blocking, certificate validation, and `referrerpolicy` / `rel="noopener noreferrer"` safeguards on external links and embeds.

### Static vs. Dynamic Webpages
- **Static Webpage:** Pre-built HTML, CSS, and JavaScript files served identically to every visitor (fast, cacheable, suited for GitHub Pages and AWS S3).
- **Dynamic Webpage:** Content generated per request by a backend server and database (such as Express.js with MS SQL Server).

### Semantic vs. Non-Semantic HTML
- Without CSS, `<section>`, `<article>`, `<aside>`, and `<div>` render identically as block-level elements.
- Semantic elements provide structural meaning to **screen readers (accessibility)**, **search engines (SEO)**, and **developers**.

### Client-Side vs. Server-Side Form Validation
- **Client-Side Validation** (HTML5 attributes and JavaScript) gives immediate user feedback, **but cannot be trusted alone** because it can be bypassed via browser DevTools or direct HTTP requests.
- **Server-Side Validation** (backend route checks and database constraints) is required to enforce security and data integrity.

### Introduction to HTTP Methods

| Method | Purpose |
| :--- | :--- |
| `GET` | Retrieve a resource from the server |
| `POST` | Submit data to create a new resource |
| `PUT` / `PATCH` | Replace or partially update an existing resource |
| `DELETE` | Remove an existing resource |

---

## 3. How to Run
Open any `.html` file directly in a browser, or run via **VS Code Live Server** (`Right-click → Open with Live Server`) so local iframes and media load properly.

## 4. Output Screenshots
- ![HTML Fundamentals Output](./assets/screenshots/01-html-fundamentals.png)
- ![Multimedia SVG Video Audio](./assets/screenshots/04-multimedia.png)
- ![HTML5 Registration Form](./assets/screenshots/05-html5-forms.png)