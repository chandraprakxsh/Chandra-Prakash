# Chandra Prakash — Portfolio Website

A warm, tactile, editorial portfolio website built for **Chandra Prakash** (AI, ML, and Web Developer based in Hyderabad, India). The project features a paper/postcard-inspired theme, high-contrast typography, interactive micro-animations, a responsive dark mode, and an interactive Psyduck easter egg.

---

## 🚀 How to Run the Project

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher recommended) and **npm** installed on your system. You can verify your installation by running:
```bash
node -v
npm -v
```

### 2. Install Dependencies
Navigate to the project root directory and run the following command to install all required libraries (Vite, React, GSAP, Framer Motion, Unframer, Lucide React, etc.):
```bash
npm install
```

### 3. Run the Development Server
Launch the local development environment using Vite:
```bash
npm run dev
```
Once started, the console will display the local address. Open your browser and navigate to:
```
http://localhost:5173/
```

### 4. Build for Production
To generate a highly optimized and minified production build inside the `dist/` directory, run:
```bash
npm run build
```

### 5. Preview the Production Build
To test the built production bundle locally before deploying:
```bash
npm run preview
```

---

## 📂 Codebase & Folder Directory Structure

Here is a breakdown of the core files under the `src/` directory and what each piece of code does:

### 📁 Root Configuration Files
* **[index.html](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/index.html)**: The main entry HTML document. It features Google Fonts imports and a lightweight script in the `<head>` to read `localStorage` and apply the theme (`data-theme="dark"` or `"light"`) instantly before painting the DOM, eliminating any initial white screen flash.
* **[src/main.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/main.jsx)**: The React entry point that binds the main `<App />` component to the DOM root.
* **[src/App.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/App.jsx)**: Sets up the global router, routes pages, embeds the custom mouse cursor, renders the global header and footer, and handles the state activation of the Psyduck easter egg overlay.

### 📁 Core Style System
* **[src/index.css](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/index.css)**: The global styling sheet containing:
  * **Design Tokens**: Color variables (Cream, Coral Rose, Charcoal, Yellow), font families (Space Grotesk & Fira Code), margins, and transitions.
  * **Dark Theme Overrides**: Redefines colors under `[data-theme="dark"]` for a sleek dark grey layout (`#1f1f1f`).
  * **Postcard Layout**: The `.postcard` styling representing cream physical paper sheets with rotating hovers, stamp price badges, dashed line dividers, and responsive layout wraps.
  * **Theme Transition Helper**: Temporarily forces a smooth `0.5s` transition on background colors, border colors, and shadows when toggling themes, while respecting `prefers-reduced-motion` settings.

### 📁 Framer Code Handoff (`src/framer/`)
* **[EnvelopeForm.js](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/framer/EnvelopeForm.js)**: The imported Framer Envelope Form component compiled by the Unframer compiler. Features interactive canvas-level motion states (Open, Form Slide In, Closed variants) representing physical envelopes opening up to reveal input fields.
* **[styles.css](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/framer/styles.css)**: The default layout styling exported by Framer.

### 📁 Components (`src/components/`)
* **[Navbar.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/components/Navbar.jsx)**: A floating header bar. To maintain visibility, it is locked to a bright cream card background with scoped light variables so that menu labels, bracket logos, active route highlights, and GitHub buttons are clearly readable across dark page backdrops. Includes a mobile drawer menu.
* **[Footer.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/components/Footer.jsx)**: The page footer containing copyrights, Hyderabad metadata, and:
  * **FooterLogo**: A custom React component that rolls symbols randomly when hovered.
  * **PsyduckClicker**: Tracks sequential mouse clicks on the Psyduck GIF, showing custom text bubbles and resetting if the user stops clicking. Triggers the easter egg at 7 clicks.
  * **Dark Mode Toggle**: A toggle button `[ theme: light / dark ]` that updates document themes and saves the user preference.
* **[PsyduckEaster.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/components/PsyduckEaster.jsx)**: The easter egg page. Displays a solid black screen with a centered glowing pill button reading `"Trust me"`. Clicking it plays music and spawns a fullscreen overlay of dancing animated Psyducks.
* **[CustomCursor.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/components/CustomCursor.jsx)**: Renders a smooth custom cursor ring and dot follower that scales up and tracks elements dynamically.
* **[PageTransition.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/components/PageTransition.jsx)**: Leverages Framer Motion to create smooth page transitions when navigating routes.

### 📁 Pages (`src/pages/`)
* **[Home.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/pages/Home.jsx)**: The portfolio homepage. Features:
  * An interactive postcard that types personal details line-by-line using a custom typewriter React hook.
  * An animated scrolling ticker displaying skill keywords (e.g. PyTorch, YOLO, React).
  * A showcase grid displaying featured projects and link portals.
* **[Work.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/pages/Work.jsx)**: The project showcase page. Groups deep learning projects (AI Estimator, YOLO models) and web layouts, filtering them by status (completed, WIP).
* **[About.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/pages/About.jsx)**: Detailed biography page. Renders academic GPA metrics, coursework tags, skill category arrays, and a static `.postcard` representing Chandra's origin profile details.
* **[Contact.jsx](file:///c:/Users/praka/Desktop/Project/Chandra-Prakash/src/pages/Contact.jsx)**: The contact page. Renders the interactive `<EnvelopeForm />` component on the left side of the layout grid, complete with links to social profiles.
