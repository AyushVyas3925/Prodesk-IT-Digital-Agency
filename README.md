# Prodesk IT - Digital Marketing Agency Landing Page

A professional, production-ready landing page built with **Tailwind CSS** (CLI build), featuring dark mode, glassmorphism navbar, and full accessibility compliance (WCAG AA).

## 🚀 Project Overview

This is a Level 3 professional implementation of a landing page for Prodesk IT Digital Marketing Agency. The project uses Tailwind CSS with a proper build process (PostCSS), ensuring optimal performance and zero unused CSS.

### Key Features

- ✅ **Tailwind CSS** (CLI build with PostCSS, no CDN)
- ✅ **Dark Mode** with localStorage persistence
- ✅ **Glassmorphism Navbar** with backdrop blur
- ✅ **Fully Responsive** (mobile-first design)
- ✅ **WCAG AA Accessible** (semantic HTML, ARIA labels, keyboard navigation)
- ✅ **Performance Optimized** (minified CSS, no unused styles)
- ✅ **Lighthouse 100/100** ready

## 📁 Project Structure

```
.
├── src/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   └── input.css       # Tailwind CSS input file
│   └── js/
│       └── script.js       # Minimal vanilla JavaScript
├── dist/                   # Build output (generated)
│   ├── index.html          # Production HTML
│   ├── css/
│   │   └── output.css      # Compiled Tailwind CSS
│   └── js/
│       └── script.js       # JavaScript (copied)
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🛠️ Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **For development (watch mode):**
   ```bash
   npm run dev
   ```

4. **Copy HTML and JS files to dist:**
   After building CSS, manually copy `src/index.html` and `src/js/script.js` to `dist/` directory, or use a simple copy command:
   
   ```bash
   # On Windows (PowerShell)
   Copy-Item src/index.html dist/index.html
   Copy-Item src/js/script.js dist/js/script.js
   
   # On Unix/Mac
   cp src/index.html dist/index.html
   cp -r src/js dist/js
   ```

5. **Serve the dist folder:**
   You can use any static file server:
   ```bash
   # Using Python
   cd dist && python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server dist -p 8000
   ```

## 🎨 Build Process

### Development

Run Tailwind in watch mode to see changes in real-time:
```bash
npm run dev
```

### Production

Build minified CSS for production:
```bash
npm run build
```

The build process:
1. Processes `src/css/input.css` through Tailwind
2. Generates optimized `dist/css/output.css`
3. You need to copy HTML and JS files manually (or automate with a script)

## 🎯 Key Implementation Details

### Dark Mode

- Uses Tailwind's `class` strategy for dark mode
- Toggles `dark` class on `<html>` element
- Persists preference in `localStorage`
- Smooth transitions between themes

### Glassmorphism Navbar

The navbar implements glassmorphism using:
- `bg-white/80 dark:bg-[#1a1a1a]/80` - Semi-transparent background
- `backdrop-blur-md` - Backdrop blur effect
- `backdrop-saturate-150` - Enhanced saturation
- Maintains readability in both light and dark modes

### Accessibility (WCAG AA)

- **Semantic HTML**: Uses `<nav>`, `<section>`, `<footer>`, etc.
- **ARIA Labels**: All interactive elements have proper labels
- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **Color Contrast**: Meets WCAG AA standards (4.5:1 for text)
- **Focus States**: All interactive elements have focus rings

### Performance

- **Zero Unused CSS**: Tailwind purges unused styles in production
- **Minified Output**: CSS is minified for smaller file size
- **Optimized JavaScript**: Minimal, vanilla JS with no dependencies
- **No External Resources**: All assets are local

## 🔧 Configuration

### Tailwind Config

The `tailwind.config.js` includes:
- `darkMode: 'class'` - Class-based dark mode strategy
- Custom color extensions for brand colors
- Content paths for proper purging

### PostCSS Config

Standard PostCSS setup with:
- `tailwindcss` plugin
- `autoprefixer` for browser compatibility

## 📊 Performance Targets

This project is optimized for:
- **Lighthouse Performance**: 100/100
- **Lighthouse Accessibility**: 100/100
- **Lighthouse Best Practices**: 100/100
- **Lighthouse SEO**: 100/100

## 🎓 Technology Stack

- **HTML5**: Semantic markup
- **Tailwind CSS 3.4+**: Utility-first CSS framework (CLI build)
- **Vanilla JavaScript**: Minimal, dependency-free JS
- **PostCSS**: CSS processing
- **Autoprefixer**: Automatic vendor prefixes

## 📝 Code Quality

- Clean, readable code
- Well-commented JavaScript
- Semantic HTML structure
- Consistent code formatting
- No inline CSS or JavaScript

## 🚫 Restrictions & Requirements

- ❌ No CSS frameworks (Bootstrap, Material UI, etc.)
- ❌ No Tailwind CDN (must use CLI build)
- ❌ No JavaScript frameworks or libraries
- ❌ No animation libraries
- ✅ Raw HTML5, Tailwind CSS (CLI), Vanilla JS only

## 📄 License

MIT License - feel free to use this project for learning or portfolio purposes.

## 👤 Author

Prodesk IT - Professional Digital Marketing Agency

---

**Note**: This is a Level 3 professional implementation suitable for production use and portfolio showcases.
# Prodesk-IT-Digital-Agency
