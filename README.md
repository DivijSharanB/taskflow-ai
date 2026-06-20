# TaskFlow AI - SaaS Landing Page

A modern, production-ready, fully responsive SaaS landing page for **TaskFlow AI** — an intelligent workflow and team collaboration platform.

This landing page features premium UI/UX design, custom glassmorphism effects, a dual dark/light theme, interactive elements, a dynamic blog section integrated with an external API, a fully validated contact form, and robust responsiveness and accessibility practices.

## Folder Structure

```text
frontend-task/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── app.js
├── images/
├── README.md
└── .gitignore
```

## Features

- **Modern SaaS Design**: Vibrant gradient schemes, clean grid systems, micro-animations, glassmorphism components, and card hover effects.
- **Theme Switcher**: Instant switching between Light and Dark mode with choice persistence (saved in `localStorage`).
- **Interactive Sticky Navigation**: Smart header that remains visible on scroll and includes an accessible hamburger menu for mobile/tablet screen sizes.
- **Dynamic Statistics**: Micro-animated counters and interactive statistics cards in the hero section.
- **Interactive Features Grid**: Six custom-designed cards with hover animations and integrated SVG icons.
- **Flexible Pricing Plans**: Starter, Professional (highlighted with visual distinction), and Enterprise tiers.
- **Accessible Contact Form**: Full JavaScript validation, checking email format and required fields, showing inline errors, and presenting a custom success overlay upon successful submit.
- **Dynamic Blog System**: Real-time integration with [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) showcasing:
  - Skeleton loading states to avoid layout shifts.
  - Interactive pagination/post layout.
  - Robust error boundary message on API failures.
- **Performance & Accessibility**: Optimized DOM operations, semantic markup, keyboard accessibility support (for skip links, form inputs, toggle, modal), high contrast colors, and ARIA labels.

## How to Run

1. Open `index.html` directly in any web browser.
2. For the best experience (including the API-based blog integration and dark mode persistence), it is recommended to run the page using a local development server:
   - If you have Python: `python -m http.server 8000`
   - If you have Node.js: `npx serve .` or `npm install -g live-server && live-server`
