# Module 02: CSS3, Responsive Design & Web Performance

Hands-on stylesheets and reference notes covering CSS3 selectors, typography, the Box Model, Flexbox, CSS Grid, custom properties, media queries, animations, and web performance concepts.

---

## 1. Practice Files

| # | HTML File | Stylesheet(s) | Concepts Demonstrated |
| :--- | :--- | :--- | :--- |
| 1 | [`01-selectors-and-gradients.html`](./01-selectors-and-gradients.html) | [`css/selectors.css`](./css/selectors.css) | Element, class, ID, compound selectors (`h3#id`, `h3.class`), direct child combinator (`>`), `:nth-child(odd/even)`, `linear-gradient()`, `box-shadow`, and `border-radius`. |
| 2 | [`02-typography-borders-boxmodel.html`](./02-typography-borders-boxmodel.html) | [`css/typography-boxmodel.css`](./css/typography-boxmodel.css) | Web-safe font stacks, Google Fonts (`Poppins`, `Playfair Display`, `JetBrains Mono`), per-side border styles, `text-decoration` controls, background images, and CSS Box Model spacing. |
| 3 | [`03-flexbox-grid-responsive.html`](./03-flexbox-grid-responsive.html) | [`css/layouts-responsive.css`](./css/layouts-responsive.css) | `:root` CSS variables (`var()`), Flexbox row and column layouts, CSS Grid multi-column cards and background image tiles, and mobile-first `@media (min-width)` breakpoints (`600px`, `992px`). |
| 4 | [`04-animations-and-hover.html`](./04-animations-and-hover.html) | [`css/animations.css`](./css/animations.css), [`css/hover-effects.css`](./css/hover-effects.css) | Custom `@keyframes` animations, `Animate.css` utility animations via CDN, and reusable `.hvr-buzz` / `.hvr-wobble-vertical` hover effects. |

---

## 2. Core Web Engineering Concepts

### Time Zones & Unix Epoch Time
- **Unix Epoch Time:** Counts the number of seconds elapsed since `1970-01-01T00:00:00Z` (UTC), giving distributed systems a timezone-agnostic timestamp representation.
- **Best Practice:** Store and transmit timestamps in **UTC** (ISO 8601 or epoch seconds/milliseconds) on the backend and convert to the user's local time zone only at the presentation layer.

### Copyright & Open-Source Licensing
- Digital media (images, fonts, icons, audio, video) are protected by copyright by default—production and portfolio repositories should use royalty-free or properly attributed assets.
- Open-source software licenses (e.g., **MIT**, **Apache 2.0**, **GPL**) explicitly define how third-party libraries and templates may be modified, redistributed, and used commercially.

### Application Performance Monitoring (APM)
- APM tools track real-world latency, error rates, resource bottlenecks, and Core Web Vitals (such as Largest Contentful Paint and Cumulative Layout Shift) so performance regressions are caught early.

### Compression & Minification
- **Minification:** Strips whitespace, comments, and redundant syntax from CSS and JavaScript bundles (`style.min.css`) without changing behavior.
- **Compression:** Servers compress text assets on the wire using **Gzip** or **Brotli**, and modern sites serve optimized image formats (such as **WebP** or **AVIF**) to minimize payload size.

### Browser Security & Sandboxing
- Modern browsers isolate tabs, rendering engines, and cross-origin `<iframe>` embeds inside OS-level **sandboxes**, preventing untrusted scripts or compromised pages from accessing local files or other origins' memory.

---

## 3. How to Run
Open any `.html` file in a browser or launch via **VS Code Live Server**. For `03-flexbox-grid-responsive.html`, open DevTools (`F12`) and toggle Device Toolbar (`Ctrl + Shift + M`) to inspect how the grid switches from 1 column (mobile) to 2 columns (`>= 600px`) and 3 columns (`>= 992px`).

## 4. Output Screenshots
- ![Selectors and Gradients](./assets/screenshots/01-selectors-gradients.png)
- ![Typography and Box Model](./assets/screenshots/02-typography-boxmodel.png)
- ![Flexbox Grid Responsive Layout](./assets/screenshots/03-flexbox-grid-responsive.png)
- ![CSS Animations and Hover](./assets/screenshots/04-animations-hover.png)