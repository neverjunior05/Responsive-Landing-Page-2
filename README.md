# Lumen — Modern Product Team Platform

A high-quality, responsive landing page built as a foundational template for SaaS products, portfolios, and digital experiences. The page is designed to load fast, look stunning on every device, and feel delightful to interact with.

## ✨ Features

- **Responsive across all viewports** — fluid layouts from 320px mobile to ultra-wide desktop
- **Sticky header with scroll-aware styling** — transparent at the top, blurred + bordered when scrolled
- **Smooth scroll navigation** with active-section highlighting
- **Mobile-friendly hamburger menu** that gracefully collapses on small screens
- **Reveal-on-scroll animations** powered by `IntersectionObserver`
- **Form validation** — email regex check with friendly inline error states
- **Reduced-motion support** — respects `prefers-reduced-motion` for accessibility
- **Modern CSS** — `clamp()`, custom properties, container queries, gradient masks, glassmorphism
- **Zero external runtime dependencies** — no icon libraries, no animation frameworks, no UI kits

## 🧱 Tech Stack

- **HTML5** — semantic markup (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- **CSS3** — custom properties, Grid, Flexbox, animations, mask-image, container queries
- **JavaScript (ES6+)** — `IntersectionObserver`, form validation, scroll listeners
- **Inter** — Google Fonts (loaded via `<link>`)
- **Vite + React + Tailwind CSS** — used here for the build pipeline; the output is plain HTML/CSS/JS

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The dev server will start on `http://localhost:5173` by default.

## 📁 Project Structure

```
.
├── index.html              # Entry HTML — title, meta, font links, root element
├── README.md               # This file
├── package.json            # Dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite build configuration
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # All landing page sections (Header, Hero, Features, etc.)
    ├── index.css           # Tailwind + custom theme, animations, utilities
    └── utils/
        └── cn.ts           # Classname helper
```

## 🎨 Design System

| Token         | Value        | Usage                       |
| ------------- | ------------ | --------------------------- |
| `--color-ink-*` | Deep navy palette | Backgrounds, text, surfaces |
| `--color-accent-*` | Cyan / electric blue | Primary actions, highlights |
| `--color-violet-500` | Vivid violet | Secondary accent, gradients |
| `--font-sans`  | Inter        | Body, headings, UI          |

The visual language is **dark-first** with cyan→violet gradients, glassmorphism surfaces, and a subtle dotted grid background that adds depth without distraction.

## ♿ Accessibility

- Semantic HTML throughout
- `aria-expanded`, `aria-invalid`, `aria-describedby` on interactive elements
- Visible focus rings on all inputs and buttons
- Color contrast meets WCAG AA (4.5:1) for body text
- `prefers-reduced-motion` disables animations and smooth scrolling

## 📐 Responsive Behavior

| Breakpoint | Layout                              |
| ---------- | ----------------------------------- |
| `< 640px`  | Single column, hamburger menu, stacked CTAs |
| `640–1024px` | Two-column grids, compact spacing   |
| `> 1024px`  | Full multi-column layouts, max-width 7xl container |

`overflow-x: hidden` is applied globally to prevent any horizontal scrollbars from appearing.

## 📝 License

MIT — use this template freely for personal and commercial projects.