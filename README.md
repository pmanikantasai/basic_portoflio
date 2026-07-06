# Premium Software Engineer Portfolio

A premium, production-ready, and highly animated personal portfolio website designed for **PALLAPU MANIKANTASAI**. Built utilizing **React + Vite + Tailwind CSS + TypeScript + Framer Motion**, this project features interactive micro-animations, glassmorphic UI card matrices, and dynamic GitHub integration.

---

## 🚀 Live Demo & Deployment
This project is configured to run out-of-the-box and deploy instantly on **Vercel** with zero configuration required.

---

## 🛠️ Technical Stack
* **Frontend Library:** React 19 (Hooks, Context)
* **Build System:** Vite (Fast HMR, optimized bundler)
* **Styling:** Tailwind CSS (Responsive grid, Obsidian dark base, theme selectors)
* **Animations:** Framer Motion (Scroll reveal triggers, entry slides, floating indicators)
* **Icons:** React Icons & Lucide Icons
* **Data Layer:** Dynamic GitHub API endpoints (repos & profile fetchers) + offline client caching/fallbacks
* **Confetti Engine:** Canvas Confetti (interactive forms submit bursts)

---

## ✨ Features
1. **Mesmerizing Landing Page:** Glowing, floating background blobs and a typing role simulator (*Full Stack Developer | Python Developer | AI Enthusiast*).
2. **About Me Pillars:** Interactive tilt-hover grids highlighting core concepts (REST APIs, MERN Stack, AI, Python script scrapers).
3. **Responsive Timelines:** Sleek, scroll-triggered experience and education timeline maps.
4. **Dynamic Projects Gallery:** Connects dynamically with the GitHub API to list public repositories. Features live typing searches and topic-based tags sorting filters.
5. **Interactive GitHub Statistics:** Custom SVG grid cells representing real contribution commits, streak trackers, and dynamic language shares.
6. **Printable Resume Engine:** Clicking the *Download Resume* buttons dynamically compiles Pallapu Manikantasai's details into a clean print CSS layout and initiates the browser's PDF print module.
7. **Contact Actions:** Form field validations, copy-to-clipboard badges (with checkmark alert delays), and successful submit particle bursts.
8. **SEO & Metadata:** Custom XML sitemaps, robots configurations, meta headings, Open Graph parameters, Twitter cards, and complete JSON-LD structured schemas.

---

## 💻 Local Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/pmanikantasai/portfolio.git
   cd portfolio
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Verify Lints & Compile Checks**
   ```bash
   npm run lint
   ```

5. **Generate Production Package**
   ```bash
   npm run build
   ```
   Build files will be generated inside the `dist/` directory.

6. **Preview Production Build Locally**
   ```bash
   npm run preview
   ```

---

## 🌐 Vercel Deployment Checklist
This project conforms with Vercel's zero-override settings:
* **Framework Preset:** Vite
* **Build Command:** `npm run build`
* **Output Directory:** `dist`
* **Install Command:** `npm install`
* No environment variables are strictly required to start, as the GitHub hook automatically handles standard public profiles.
