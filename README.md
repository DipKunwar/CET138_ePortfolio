# CET138 Full Stack Development — Assignment 1 ePortfolio

- **Student:** Dip Kunwar
- **Programme:** BSc.IT — ISMT College (University of Sunderland)
- **Module:** CET138 Full Stack Development
- **Website Link:** (https://dipkunwar.github.io/CET138_ePortfolio/)

## Project Structure
- `index.html` — Main ePortfolio landing page covering all 5 required sections with embedded interactive demos and technical explanations.
- `css/style.css` — Shared responsive stylesheet and light/dark theme tokens.
- `css/demos.css` — Styles for the standalone demos, including dark-mode-aware demo components.
- `js/main.js` — Shared theme switcher and vanilla ES6+ JavaScript powering the interactive Full Stack Architecture Explorer, CSS Playground, and Sprint Task Tracker with immutable task updates, category filtering, and progress tracking.
- `js/html-demo.js` — Form submission behavior for the standalone HTML5 demo.
- `js/javascript-demo.js` — Search, filtering, and simulated API behavior for the standalone JavaScript demo.
- `js/playground.js` — HTML/CSS/JavaScript editor, preview runner, and reset behavior for the sandboxed code playground.
- `css/playground.css` — Responsive code editor and preview layout.
- `demos/html-demo.html` — Standalone working example of semantic HTML5 landmarks and native form constraint validation.
- `demos/css-demo.html` — Standalone working example of intrinsic CSS Grid layouts, Flexbox alignment, and hover transitions.
- `demos/bootstrap-demo.html` — Standalone working example of Bootstrap 5.3 responsive 12-column grid, navbar, accordion, alert, and modal components.
- `demos/javascript-demo.html` — Standalone working example of live search filtering and simulated asynchronous `async/await` API state updates.
- `demos/playground.html` — Interactive HTML, CSS, and JavaScript playground with an isolated live preview.
- `vendor/bootstrap/` — Local Bootstrap 5.3.3 CSS/JavaScript assets and the upstream MIT license, used by the Bootstrap demo so it works offline.

## How to Run
Extract the `.zip` archive and open `index.html` in any modern web browser (Chrome, Brave, Firefox, Edge). All styles, scripts, and demos are included locally and work offline.

The theme switcher is available on the main page and each standalone demo. Its selection is saved and shared across pages.
