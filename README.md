# Prodesk IT - Digital Marketing Agency Landing Page

A professional, production-ready landing page built with **Vanilla CSS and JavaScript**, featuring dark mode, glassmorphism navbar, responsive design, and full accessibility compliance (WCAG AA).

## 🚀 Project Overview

This is a professional implementation of a landing page for Prodesk IT Digital Marketing Agency. The project uses modern CSS with CSS Variables, vanilla JavaScript, and is optimized for Lighthouse 100/100 scores.
## 🔗Project link
LINK:-   https://prodesk-it-digital-agency.netlify.app/

### Key Features

- ✅ **Vanilla CSS** with CSS Variables for theming
- ✅ **Dark Mode** with localStorage persistence
- ✅ **Glassmorphism Navbar** with backdrop blur and transparency
- ✅ **Fully Responsive** (mobile-first design with fixed navbar on mobile)
- ✅ **WCAG AA Accessible** (semantic HTML, ARIA labels, proper contrast ratios)
- ✅ **Performance Optimized** (non-render-blocking fonts, optimized CSS)
- ✅ **Lighthouse 100/100** ready (Performance & Accessibility)

## 📁 Project Structure

```
.
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Main stylesheet with CSS Variables
├── js/
│   └── script.js       # Vanilla JavaScript for interactivity
├── src/                # Source files (if using build process)
│   ├── index.html
│   ├── css/
│   │   └── input.css
│   └── js/
│       └── script.js
├── package.json        # Dependencies (if any)
├── postcss.config.js    # PostCSS configuration (if using)
├── tailwind.config.js  # Tailwind config (if using)
└── README.md          # This file
```

## 🎯 Functionality

### 1. Dark Mode Toggle
- Toggle between light and dark themes
- Preference saved in localStorage
- Smooth transitions between themes
- Theme persists across page reloads

### 2. Responsive Navigation
- **Desktop**: Sticky navbar with horizontal menu
- **Mobile**: Fixed navbar with hamburger menu
- Mobile menu opens/closes on hamburger click
- Smooth scroll to sections
- No horizontal scroll on mobile

### 3. Interactive Elements
- Hover effects on navigation links
- Button hover effects with color changes and scale
- Service cards with hover animations
- Smooth scroll behavior

### 4. Sections
- **Hero Section**: Main headline with CTA buttons
- **About Section**: Company information
- **Services Section**: Service cards grid (SEO, Web Development, Digital Marketing)
- **Contact Section**: Contact form
- **Footer**: Social links and copyright

## 🛠️ Code Structure

### CSS Architecture

The CSS uses a modern approach with CSS Variables for theming:

```css
:root {
    --primary: #2563EB;
    --bg-body: #F3F4F6;
    --text-main: #111827;
    /* ... more variables */
}

body.dark-mode {
    --bg-body: #0F172A;
    --text-main: #F9FAFB;
    /* ... dark mode overrides */
}
```

**Key CSS Features:**
- CSS Variables for consistent theming
- Glassmorphism navbar with `backdrop-filter: blur()`
- Responsive breakpoints at `max-width: 768px`
- Mobile-first approach
- WCAG AA compliant color contrasts

### JavaScript Structure

**Main Functions:**
1. **Dark Mode Toggle**: Manages theme switching and localStorage
2. **Mobile Menu Toggle**: Handles hamburger menu open/close
3. **Smooth Scroll**: Implements smooth scrolling to sections
4. **Navbar Scroll Effect**: Adds shadow on scroll
5. **Service Card Interactions**: Adds hover effects

**Code Pattern:**
- Event-driven architecture
- No external dependencies
- Clean, readable code
- Proper error handling with null checks

### HTML Structure

```html
<body class="light-mode">
    <header class="navbar">
        <!-- Navigation -->
    </header>
    <main>
        <section id="home" class="hero-section">
            <!-- Hero content -->
        </section>
        <section id="about" class="section">
            <!-- About content -->
        </section>
        <section id="services" class="section">
            <!-- Services grid -->
        </section>
        <section id="contact" class="section">
            <!-- Contact form -->
        </section>
    </main>
    <footer class="footer">
        <!-- Footer content -->
    </footer>
    <script src="js/script.js" defer></script>
</body>
```

## 🎨 Design Features

### Glassmorphism Navbar
- Semi-transparent background (`rgba(255, 255, 255, 0.7)`)
- Backdrop blur effect (`blur(10px)`)
- Saturation enhancement
- Smooth transitions

### Color Scheme
- **Light Mode**: Blue primary (#2563EB), white backgrounds
- **Dark Mode**: Blue primary, dark backgrounds (#0F172A)
- **Accent Colors**: Orange/amber for dark mode highlights

### Typography
- **Font**: Inter (Google Fonts)
- **Fallback**: System fonts (system-ui, -apple-system, sans-serif)
- **Loading**: Non-render-blocking with preload technique

### Responsive Design
- **Desktop**: Full-width layout, horizontal navigation
- **Mobile**: Fixed navbar, vertical menu, optimized spacing
- **Breakpoint**: 768px

## 🔧 Setup & Installation

### Quick Start

1. **Clone or download the project**

2. **Open `index.html` in a browser**
   - No build process required
   - Works directly with file system

3. **For development server** (optional):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   ```

### File Structure Details

- **index.html**: Main HTML structure
- **css/style.css**: All styles (445+ lines)
- **js/script.js**: All JavaScript functionality (95 lines)

## 📊 Performance Optimizations

### Lighthouse Optimizations
- ✅ Non-render-blocking Google Fonts (preload with onload)
- ✅ Optimized CSS (minimal, efficient selectors)
- ✅ WCAG AA color contrast compliance
- ✅ Semantic HTML structure
- ✅ Proper ARIA labels
- ✅ No layout shift (CLS prevention)

### Code Optimizations
- CSS Variables for efficient theming
- Minimal JavaScript (no dependencies)
- Efficient event listeners
- Smooth animations with CSS transitions

## 🎯 Accessibility Features

### WCAG AA Compliance
- **Color Contrast**: All text meets 4.5:1 ratio minimum
- **Semantic HTML**: Proper use of `<nav>`, `<section>`, `<header>`, `<footer>`
- **ARIA Labels**: All interactive elements labeled
- **Keyboard Navigation**: Full keyboard support
- **Focus States**: Visible focus indicators

### Specific Fixes Applied
- Service card text: `#111111` (light) / `#f5f5f5` (dark)
- Read more links: `#0f172a` (light) / `#e5e7eb` (dark)
- All hover states maintain contrast requirements

## 📱 Responsive Behavior

### Mobile (< 768px)
- Fixed navbar at top
- Hamburger menu (hidden by default)
- Vertical menu layout
- No horizontal scroll
- Optimized padding and spacing
- Content offset for fixed navbar

### Desktop (≥ 768px)
- Sticky navbar
- Horizontal navigation
- Full-width layout
- Original spacing preserved

## 🚀 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Variables support required
- Backdrop-filter support (graceful degradation)

## 📝 Code Quality

- ✅ Clean, readable code
- ✅ Well-organized CSS with logical grouping
- ✅ Commented JavaScript
- ✅ Semantic HTML structure
- ✅ Consistent naming conventions
- ✅ No inline styles or scripts

## 🎓 Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with Variables, Flexbox, Grid
- **Vanilla JavaScript**: ES6+ features, no frameworks
- **Google Fonts**: Inter font family

## 📄 License

MIT License - feel free to use this project for learning or portfolio purposes.

## 👤 Author

Prodesk IT - Professional Digital Marketing Agency

---

**Note**: This is a production-ready implementation optimized for performance, accessibility, and user experience.
