# Module 03: Bootstrap 5 & Responsive UI Components

Hands-on practice files and reference notes covering Bootstrap 5 grid layouts, utility classes, reusable components, responsive templates, CDN delivery, release versioning, and data integrity hashing.

---

## 1. Practice Files

| # | File | Concepts Demonstrated |
| :--- | :--- | :--- |
| 1 | [`01-bootstrap-grid-and-utilities.html`](./01-bootstrap-grid-and-utilities.html) | Bootstrap 5.3.3 CDN setup with SHA-384 Subresource Integrity (`integrity` + `crossorigin`), `data-bs-theme="light"`, responsive 12-column grid (`container`, `row`, `col-*`), badges, buttons, and contextual alerts. |
| 2 | [`02-bootstrap-cards-showcase.html`](./02-bootstrap-cards-showcase.html) | Multi-column responsive card deck using `row-cols-*`, `.card-img-top`, `.card-body`, `.object-fit-cover`, and equal-height flexbox card alignment (`h-100`). |
| 3 | [`03-responsive-profile-template.html`](./03-responsive-profile-template.html) | Complete responsive profile landing page template featuring a sticky collapsible navbar, full-height hero section, sticky sidebar quick navigation, skills grid, interactive Bootstrap carousels, and a responsive 3-column footer. |

---

## 2. Core Web Engineering Concepts

### Content Delivery Networks (CDNs)
- A **CDN** (such as jsDelivr or Cloudflare) caches static libraries like `bootstrap.min.css` and `bootstrap.bundle.min.js` on globally distributed edge servers.
- Serving frameworks through a CDN reduces latency, lowers origin server load, and improves page load times across regions.

### Software Releases & Semantic Versioning (SemVer)
- Libraries follow **Semantic Versioning (`MAJOR.MINOR.PATCH`)**—for example, `5.3.3`:
  - **MAJOR (`5`):** Breaking API or class-name changes.
  - **MINOR (`3`):** Backward-compatible new features and utilities.
  - **PATCH (`3`):** Backward-compatible bug and security fixes.
- Pinning an exact release version in CDN URLs prevents unexpected UI regressions caused by upstream breaking changes, while release notes / changelogs track deprecations and security patches.

### Cryptographic Hashing & Subresource Integrity (SRI)
- **Hashing** (e.g., SHA-256, SHA-384) maps a file's exact byte content to a fixed-length digest; changing even a single character produces a completely different hash.
- **Subresource Integrity (`integrity="sha384-..."`)** instructs the browser to hash every fetched CDN file and compare it against the expected digest—blocking execution automatically if a third-party file is corrupted or tampered with.

---

## 3. How to Run
Open any `.html` file in a browser (internet access is required for the Bootstrap 5.3.3 CDN). Resize the viewport or open DevTools Device Toolbar (`Ctrl + Shift + M`) to test navbar collapse, grid stacking, and sidebar reflow.

## 4. Output Screenshots
- ![Bootstrap Grid and Utilities](./assets/screenshots/01-bootstrap-grid-utilities.png)
- ![Bootstrap Cards Showcase](./assets/screenshots/02-bootstrap-cards.png)
- ![Responsive Profile Template](./assets/screenshots/03-responsive-profile-template.png)