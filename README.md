# Personal Portfolio Website — MET CS 601 Term Project

**Author:** Tiansheng Fu  
**Course:** MET CS 601 — Frontend Web Application Development (Fall 2026)  
**Live Site:** `https://tsf25finalproject.netlify.app/`
**GitHub Repo:** https://github.com/tsf25/METCS601_Final_Project
**Video presentation:** https://drive.google.com/file/d/1NcbvlqUvcZac9Mnav2SH5NclsllIyFOV/view?usp=sharing

---

## Project Overview

This is a multi-page personal portfolio and resume single-page application (SPA) built with **React**, **Vite**, and **React Router**. It presents my academic transition from Supply Chain Management and Business Analytics at Syracuse University to Software Development at Boston University Metropolitan College, along with my coursework projects, photo gallery, interactive game tier list, and contact form.

---

## Pages & Routing

The application uses `react-router-dom` with a persistent `Header` and `Footer` shared across all views:

- **Home (`/`):** Introduction, Steam-Nordic hero banner, and quick navigation cards.
- **About (`/about`):** Academic background, personal interests, and an interactive HTML5 Drag-and-Drop game tier list.
- **Resume (`/resume`):** Education history, categorized technical skills, and relevant graduate coursework.
- **Projects (`/projects` & `/projects/:id`):** JSON-driven grid of coursework projects (`MET CS 601` and `MET CS 665`) linking to dynamic detail pages with GitHub repository links and missing-ID fallback handling.
- **Gallery (`/gallery`):** Responsive photo grid showcasing Boston and Syracuse milestones with interactive category filtering (`All`, `Boston`, `Syracuse`).
- **Contact (`/contact`):** Direct BU email and GitHub links alongside a controlled React form with client-side JavaScript validation.
- **404 Fallback (`*`):** Clean error page with a return-home link for unrecognized URLs.

---

## Extra Credit Features (Front-End Tier)

- **Hand-Written Responsive CSS Flexbox & Grid:** Built entirely with custom CSS3 (`src/App.css`) using CSS custom properties, Flexbox, CSS Grid, and responsive media queries (no Bootstrap, Tailwind, or external UI frameworks).
- **HTML5 Drag-and-Drop API (`src/components/GameTierList.jsx`):** Uses native `draggable`, `onDragStart`, `onDragOver`, `onDrop`, and `dataTransfer` events so visitors can drag and rank 10 favorite games across `S`, `A`, and `B` tiers or reset the board.
- **Custom SVG Graphic (`src/assets/logo.svg`):** Hand-coded geometric `TF` monogram logo rendered in the persistent navigation bar.

---

## Work Process & Architectural Decisions

1. **Foundation & Migration:** Started from a cleaned React + Vite + React Router architecture (building on the modular structure from Assignment 6) and rebranded the codebase for the portfolio.
2. **Separation of Concerns:** Separated static content into local JSON files (`src/models/projects.json` and `src/models/gallery.json`), reusable UI pieces into `src/components/`, and route-level views into `src/pages/`.
3. **Visual Design:** Adopted a minimalist, Steam-inspired "Nordic" dark mode color palette (`#171a21`, `#1b2838`, `#2a475e`, and `#66c0f4` accent) with consistent spacing, borders, and hover transitions.
4. **Asset Handling & Error Resilience:**
   - Added a `type` field (`logo` vs. `photo`) in `gallery.json` so university logos use `object-fit: contain` without cropping while campus photos fill cards cleanly with `object-fit: cover`.
   - Handled invalid project IDs in `ProjectDetailPage.jsx` and unknown routes via `NotFoundPage.jsx`.
   - Added `public/_redirects` (`/* /index.html 200`) so direct visits or page refreshes on sub-routes work properly when hosted on Netlify.

---

## How to Run the Application
1. **Live Site:** https://tsf25finalproject.netlify.app/
2. **local host:**
- Open a terminal in the project root directory (`CS601_Final_Project_Fu`).
- Install project dependencies: `npm install`
- Start the Vite development server: `npm run dev`
- Open the local URL shown in the terminal in a browser.

## Testing & Validation
* 1. HTML W3C Markup Validation: verified `index.html` with zero errors and zero warnings.
* 2. CSS W3C CSS Validation Service: verified `src/App.css` with zero errors.
* 3. Linter & Build Verification: ran `npm run lint` (Oxlint) and `npm run build` with zero errors.
* 4. Browser Testing (Firefox): verified the Home page summary totals (`6` products, `173` units in stock, `$847.53` total value), all 6 clickable product cards, dynamic `/product/:sku` routes with loaded images and descriptions, the **Home** navigation button, and the "Product Not Found" fallback for invalid SKUs (`/product/HOL-999`).

## References

### Documentation & Web Standards
- React Documentation — [Managing State, Forms, and Conditional Rendering](https://react.dev/learn)
- React Router Documentation — [BrowserRouter, Routes, NavLink, and useParams](https://reactrouter.com/)
- MDN Web Docs — [HTML Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)
- MDN Web Docs — [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout) & [CSS Flexible Box Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout)
- MDN Web Docs — [Scalable Vector Graphics (SVG)](https://developer.mozilla.org/en-US/docs/Web/SVG)
- Vite Documentation — [Static Asset Handling & Deploying a Static Site](https://vite.dev/guide/static-deploy.html)
- Netlify Documentation — [Redirects and Rewrites for Single-Page Apps](https://docs.netlify.com/routing/redirects/rewrites-proxies/)
- Project design ideas: https://m2.material.io/design/color/dark-theme.html
- CSS organization helper: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing
- CS601 Lecture demo for module 5 and 6.
- CS601 Coursework from assignment 6, assignment 1, assignment 2.

### Referenced Coursework Repositories
- [METCS601_Inventory_System](https://github.com/tsf25/METCS601_Inventory_System) — Holiday Grocery Market React/Vite SPA
- [METCS601_Newsletter](https://github.com/tsf25/METCS601_Newsletter) — Interactive Newsletter Application
- [METCS665_Coffee](https://github.com/tsf25/METCS665_Coffee) — Automated Beverage Vending Machine (Java/Maven/JUnit)
- [METCS655_Delivery](https://github.com/tsf25/METCS655_Delivery) — Delivery Notification System (Java Design Patterns)

### Images from the gallery
- https://www.bu.edu/questrom/about/visit-questrom/life-in-boston/
- https://en.wikipedia.org/wiki/Boston_University_Terriers
- https://www.sportslogos.net/logos/view/5cn0mhfcyhgrmwidh7f0/Syracuse-Orange-Logo/2006/Primary-Dark-Logo
- https://www.iloveny.com/places-to-go/finger-lakes/syracuse-city-guide/
- https://whitman.syracuse.edu/academic-areas/management
- https://www.instagram.com/p/DHL6nnrziJ4/
