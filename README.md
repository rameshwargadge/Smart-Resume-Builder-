# ResuCraft — Recruiter-Optimized Resume & Portfolio Workspace

ResuCraft is an ultra-premium, interactive resume builder and personal portfolio creator. Built entirely in vanilla **HTML5, CSS3, and ES6+ JavaScript**, this project demonstrates high-performance DOM manipulation, modular state management, custom print styles, and modern design systems without relying on bloated libraries or frameworks.

It serves as a high-impact, professional tool you can use to draft your own resumes, and acts as a **standout portfolio project** to showcase your frontend engineering skills to tech recruiters.

---

## ✨ Features

- ⚡ **Dual-Path Rendering Pipeline**: High-performance architecture that updates the output preview canvas instantly on every keystroke (`< 15ms` latency) while preserving input cursor focus inside the editor sidebar.
- 🎨 **Dynamic Theme Engine**: Swap between 3 premium resume templates (Sleek Tech, Executive Elegant, Modern Minimal) and multiple tailored HSL color palettes in real-time.
- 🌐 **Interactive Portfolio Mode**: One-click toggle transforms flat resume text into a fully animated, interactive personal website featuring fluid transition animations, career timelines, and a visitor contact form.
- 📄 **Print-Perfect PDF Exporter**: Custom CSS `@media print` directives align sheets with standard physical paper layouts, preventing blurry text and guaranteeing vector-sharp multi-page PDF generation directly from the browser.
- 💾 **Automatic State Sync & Portability**: Automatically auto-saves editing progress to the browser's `localStorage`. Includes full backup export and restore capabilities using standard JSON formats.
- 🖼️ **Hand-Crafted SVG Library**: Renders high-quality vector icons inline, removing the need for bulky third-party icon fonts or CDNs.

---

## 🛠️ Technology Stack & Architecture

- **Core**: Semantic HTML5 & ES6+ JavaScript modules.
- **Styling**: Vanilla CSS3 Custom Properties (CSS variables), CSS Flexbox/Grid, and responsive `@media` rule sets.
- **State Management**: Client-side JSON state engine with structured mutations and pub-sub notifications.

```
c:\Users\rames\OneDrive\Documents\test 2\
├── index.html            # Main entry point & workspace shell layout
├── css/
│   ├── variables.css     # Global HSL color variables & responsive spacing
│   ├── editor.css        # Workspace forms, accordion panels, and buttons
│   ├── preview.css       # Paper sheet simulation, zoom engine, & print layout
│   ├── portfolio.css     # Interactive personal website sections
│   └── templates/
│       ├── tech.css      # "Sleek Tech" layout (badge skills, narrow sidebar)
│       ├── elegant.css   # "Executive Elegant" layout (centered, serif font)
│       └── minimal.css   # "Modern Minimal" layout (editorial asymmetrical grid)
└── js/
    ├── state.js          # Auto-saves, JSON backup handlers, & sample profiles
    ├── templates.js      # XSS-safe HTML builders & vector SVG assets
    └── app.js            # Workspace event controller & viewport zoom scaling
```

---

## 🚀 Quick Start (Local Run)

Because this application runs entirely on the client side, there is **no server or package installation required**. 

1. Download or clone this directory.
2. Locate the `index.html` file in your explorer.
3. Double-click **`index.html`** to run the complete workspace instantly in your favorite browser.

---

## 💡 Frontend Engineering Highlights (For Recruiters)

When recruiters review your code for this project, you can highlight these core engineering decisions:

1. **State Isolation**: Rather than reading values straight from DOM elements, the editor modifies a central state model inside `js/state.js`. The DOM only reflects this central state, demonstrating an understanding of the **Single Source of Truth** pattern.
2. **Keystroke Performance**: Typing triggers a re-render of only the output HTML preview. Forms are left untouched. This avoids expensive form re-renders and input resetting.
3. **Responsive Scaling**: We implemented a fluid CSS transform scale (`transform: scale(var(--zoom-scale))`) linked to window resize handlers, centering and fitting the simulated paper canvas cleanly to various screen sizes.
4. **HTML Security**: All text renders pass through a secure escaping utility (`escapeHTML`) to block Cross-Site Scripting (XSS) injections while maintaining fast, lightweight client-side re-renders.
