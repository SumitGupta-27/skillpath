# 📚 SkillPath — React Multi-Page App

A responsive multi-page React application built with React Router.

## 📁 Project Structure

```
skillpath/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              ← entry point, mounts React into index.html
    ├── App.jsx               ← sets up BrowserRouter and all Routes
    ├── index.css             ← global styles + responsive mobile styles
    │
    ├── components/           ← reusable components used across pages
    │   ├── Navbar.jsx        ← sticky nav with Home / About / Contact links
    │   ├── Footer.jsx        ← footer with nav links and copyright
    │   ├── HeroSection.jsx   ← big banner at top of landing page (uses props)
    │   ├── FeatureCard.jsx   ← card for one feature (uses props, reusable)
    │   ├── TestimonialSection.jsx ← shows 3 user testimonials (uses .map())
    │   └── CTABanner.jsx     ← "Join Now" call-to-action section
    │
    └── pages/                ← one file per route/page
        ├── LandingPage.jsx   ← / route: combines all landing components
        ├── AboutPage.jsx     ← /about route: story, mission, features
        ├── ContactPage.jsx   ← /contact route: form with validation
        └── NotFoundPage.jsx  ← * route: custom 404 page
```

## 🚀 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open your browser at http://localhost:5173
```

## 🛣️ Routes

| Path       | Page            |
|------------|-----------------|
| `/`        | Landing Page    |
| `/about`   | About Page      |
| `/contact` | Contact Page    |
| `*`        | 404 Not Found   |

## ✅ Concepts Used

- **React Components** — each UI piece is its own component
- **Props** — HeroSection, FeatureCard accept props for reusability
- **useState** — Navbar mobile menu, Contact form fields, form submission
- **Controlled Inputs** — every form input is controlled via useState
- **Event Handling** — onChange for inputs, onSubmit for form
- **e.preventDefault()** — stops page reload on form submit
- **Conditional Rendering** — error message and success message shown/hidden
- **Array.map()** — used to render FeatureCards, testimonials, features list
- **React Router** — BrowserRouter, Routes, Route, Link, useNavigate
- **defaultProps** — HeroSection and FeatureCard have default values
- **Layout Composition** — Navbar + page content + Footer on every page

## 🛠️Technologies Used

- **React**
- **Vite**
- **React Router DOM**
- **JavaScript (ES6+)**
- **CSS3**