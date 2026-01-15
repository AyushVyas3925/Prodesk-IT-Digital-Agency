# JSON Prompts Used in Development

This file contains all the  prompts that were provided during the development of the Prodesk IT Digital Marketing Agency website.

---

## Prompt 1: Building the Website (Level 2)

```json
{
  "role": "senior_frontend_developer",
  "experience": "10+ years",
  "instruction": "Act as a Senior Frontend Developer with 10+ years of professional agency experience. First analyze the internship assignment requirements and constraints, then generate production-quality frontend code that strictly follows them.",
  "project": {
    "company": "Prodesk IT",
    "week": 1,
    "type": "Landing Page",
    "description": "Build a professional landing page for a fictional Digital Marketing Agency called Prodesk IT.",
    "difficulty_level": "Level 2 (Intermediate)"
  },
  "rules": {
    "allowed_technologies": [
      "HTML5",
      "CSS (Flexbox, Grid only)",
      "Vanilla JavaScript"
    ],
    "disallowed_technologies": [
      "Bootstrap",
      "Tailwind CSS",
      "Material UI",
      "Any CSS or JavaScript framework or library"
    ],
    "styling_constraints": [
      "All styles must be written in raw CSS",
      "No inline CSS",
      "No inline JavaScript"
    ]
  },
  "requirements": {
    "responsive_design": {
      "mobile": true,
      "desktop": true,
      "media_queries": true,
      "no_horizontal_scroll": true
    },
    "navbar": {
      "logo_position": "left",
      "links_position": "right",
      "links": ["Home", "About", "Services", "Contact"],
      "sticky": true
    },
    "hero_section": {
      "headline": "We Build Digital Experiences",
      "sub_headline": "Professional digital solutions for modern businesses",
      "cta_button": "Get Started"
    },
    "services_section": {
      "layout": "Flexbox or Grid",
      "cards": ["SEO", "Web Development", "Digital Marketing"],
      "hover_lift_effect": true
    },
    "footer": {
      "copyright": true,
      "social_icons": true
    },
    "dark_mode": {
      "enabled": true,
      "toggle_location": "navbar",
      "implementation": "Toggle a CSS class on <body> using JavaScript",
      "use_css_variables": true
    },
    "micro_interactions": {
      "button_hover": "scale or color change",
      "card_hover": "slight lift",
      "transition_duration": "0.2s - 0.3s"
    }
  },
  "code_quality": {
    "semantic_html": true,
    "css_variables": true,
    "clean_comments": true,
    "file_separation": {
      "html": "index.html",
      "css": "css/style.css",
      "js": "js/script.js"
    }
  },
  "delivery_expectations": {
    "code_should_be": [
      "Clean",
      "Readable",
      "Production-ready",
      "Review-friendly"
    ],
    "explanations": "Minimal",
    "focus": "Professional frontend standards"
  },
  "execution_order": [
    "Generate index.html (structure only)",
    "Generate css/style.css (base styles + light/dark themes)",
    "Generate js/script.js (dark mode toggle + interactions)"
  ]
}
```

---

## Prompt 2: Upgrading to Level 3 (Professional)

```json
{
  "system_role": {
    "role": "Senior Frontend Engineer",
    "experience": "10+ years",
    "working_style": "Production-grade, performance-focused, accessibility-first"
  },
  "context": {
    "project_state": "Level 2 landing page already completed",
    "intent": "Upgrade and refactor the project to a fully professional Level 3 implementation suitable for real-world production and portfolio use"
  },
  "task": {
    "project": "Prodesk IT Digital Agency Landing Page",
    "level": "Level 3 (Professional)",
    "objective": "Convert the existing project into a Tailwind CSS–based, performance-optimized, accessibility-compliant production build"
  },
  "technology_stack": {
    "mandatory": [
      "HTML5",
      "Tailwind CSS (CLI or PostCSS build, NOT CDN)",
      "Minimal Vanilla JavaScript"
    ],
    "forbidden": [
      "Bootstrap",
      "Material UI",
      "Tailwind CDN",
      "Any UI framework other than Tailwind",
      "Animation libraries"
    ]
  },
  "professional_requirements": {
    "tailwind": {
      "setup": "Proper Tailwind build with tailwind.config.js and postcss.config.js",
      "dark_mode": "Class-based dark mode with persistence",
      "utility_discipline": "Avoid redundant or excessive utility classes"
    },
    "performance": {
      "lighthouse_target": {
        "performance": 100,
        "accessibility": 100,
        "best_practices": 100,
        "seo": 100
      },
      "rules": [
        "Optimized images",
        "No unused CSS",
        "No unnecessary JavaScript",
        "Zero console errors"
      ]
    },
    "accessibility": {
      "standard": "WCAG AA",
      "mandatory_checks": [
        "Semantic HTML structure",
        "Alt text for all images",
        "Keyboard navigation support",
        "Sufficient color contrast",
        "Accessible button and link labels"
      ]
    },
    "ui_design": {
      "glassmorphism": {
        "location": "Navbar",
        "requirements": [
          "Backdrop blur",
          "Semi-transparent background",
          "Readable text in light and dark mode"
        ]
      },
      "animations": "Subtle Tailwind-based transitions only"
    }
  },
  "file_and_build_rules": {
    "source_directory": "src/",
    "build_output": "dist/",
    "css_handling": "No custom CSS files except Tailwind base",
    "javascript": "Minimal, readable, and documented"
  },
  "output_expectations": {
    "deliverables": [
      "Production-ready Tailwind build",
      "Accessible and optimized HTML",
      "Dark mode with persistence",
      "Glassmorphism navbar",
      "Lighthouse 100/100 scores"
    ],
    "documentation": "README explaining build, performance, and accessibility decisions"
  },
  "error_conditions": [
    "If Tailwind is not set up using a proper build process, regenerate",
    "If Lighthouse scores are below 100, regenerate",
    "If accessibility rules are violated, regenerate",
    "If glassmorphism reduces readability, regenerate"
  ]
}
```

---

## Prompt 3: Lighthouse Accessibility & Performance Fixes

```json
{
  "system_role": {
    "role": "Senior Frontend Performance & Accessibility Engineer",
    "experience": "10+ years",
    "specialization": [
      "Google Lighthouse",
      "WCAG Accessibility",
      "Web Performance Optimization"
    ]
  },
  "context": {
    "project": "Prodesk IT Digital Agency",
    "deployment": "Live on Vercel",
    "audit_tool": "Google Lighthouse",
    "current_scores": {
      "performance": "< 100",
      "accessibility": 95
    }
  },
  "task": {
    "objective": "Fix Lighthouse Accessibility and Performance issues to achieve 100/100 scores",
    "scope": [
      "index.html",
      "css/style.css"
    ]
  },
  "accessibility_fixes": {
    "issue": "Insufficient color contrast",
    "failing_elements": [
      "article.service-card",
      "a.read-more"
    ],
    "instructions": [
      "Open css/style.css",
      "Explicitly define text and link colors inside .service-card",
      "Ensure contrast ratio >= WCAG AA (4.5:1 for normal text)",
      "Do NOT rely on inherited colors or opacity-based colors",
      "Ensure hover and focus states also meet contrast requirements"
    ],
    "required_colors": {
      "light_mode": {
        "text": "#111111",
        "link": "#0f172a"
      },
      "dark_mode": {
        "text": "#f5f5f5",
        "link": "#e5e7eb"
      }
    }
  },
  "performance_fixes": {
    "issue": "Cumulative Layout Shift caused by web fonts",
    "instructions": [
      "Open index.html",
      "Optimize Google Fonts loading to prevent layout shift",
      "Use <link rel=\"preconnect\"> for fonts.googleapis.com and fonts.gstatic.com",
      "Use <link rel=\"stylesheet\" ...> with display=swap",
      "Ensure font-family fallback is defined in CSS",
      "Do NOT introduce JavaScript-based font loading"
    ]
  },
  "render_blocking_optimization": {
    "instructions": [
      "Ensure css/style.css is the only render-blocking stylesheet",
      "Do NOT add unnecessary external CSS",
      "Keep CSS size minimal"
    ]
  },
  "constraints": {
    "do_not_change": [
      "Layout structure",
      "Animations",
      "Content",
      "Deployment setup"
    ],
    "allowed_changes": [
      "Color definitions",
      "Font loading strategy",
      "Minimal CSS refinements"
    ]
  },
  "success_criteria": {
    "lighthouse_scores": {
      "performance": 100,
      "accessibility": 100
    },
    "cls": "<= 0.01",
    "contrast_compliance": "WCAG AA"
  }
}
```

---

## Prompt 4: Performance Optimization (Google Fonts)

```json
{
  "system_role": {
    "role": "Senior Frontend Performance Engineer",
    "experience": "10+ years",
    "focus": "Lighthouse 100/100 optimization"
  },
  "context": {
    "project": "Prodesk IT Digital Agency",
    "current_scores": {
      "performance": 99,
      "accessibility": 100
    },
    "goal": "Achieve Lighthouse Performance = 100 without breaking design or functionality"
  },
  "task": {
    "files": ["index.html"],
    "objective": "Remove final render-blocking resources and micro-performance bottlenecks"
  },
  "performance_fixes": {
    "google_fonts": {
      "issue": "Render-blocking Google Fonts",
      "instructions": [
        "Modify Google Fonts loading in index.html",
        "Use preconnect for fonts.googleapis.com and fonts.gstatic.com",
        "Load Google Fonts using media='print' swap technique",
        "Ensure font-display=swap is applied",
        "Do NOT remove Google Fonts"
      ],
      "implementation_example": [
        "<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">",
        "<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>",
        "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\" media=\"print\" onload=\"this.media='all'\">",
        "<noscript>",
        "  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">",
        "</noscript>"
      ]
    }
  }
}
```

---

## Prompt 5: Mobile Responsiveness Fix

```json
{
  "system_role": {
    "role": "Senior Frontend Engineer",
    "experience": "10+ years",
    "specialization": "Responsive layouts with strict desktop preservation"
  },
  "context": {
    "project": "HTML, CSS, JavaScript website",
    "requirement": "Fix mobile responsiveness bug WITHOUT affecting desktop layout"
  },
  "task": {
    "objective": "Remove right-side overflow and prevent horizontal swipe ONLY on mobile devices, while keeping desktop layout exactly the same",
    "files": [
      "css/style.css",
      "js/script.js"
    ]
  },
  "strict_scope_rules": {
    "desktop": {
      "status": "PROTECTED",
      "instruction": "Do NOT change any desktop styles, layout, positioning, or behavior"
    },
    "mobile": {
      "breakpoint": "max-width: 768px",
      "allowed_changes": "ONLY inside this breakpoint"
    }
  },
  "mobile_fixes": {
    "scroll_behavior": {
      "horizontal_scroll": "DISABLED",
      "vertical_scroll": "ENABLED"
    },
    "css_instructions": [
      "Inside @media (max-width: 768px) ONLY:",
      "Add overflow-x: hidden to html and body",
      "Ensure no element exceeds width: 100vw",
      "Hide navigation menu completely by default using display: none",
      "Do NOT use transform, translateX, right positioning to hide menu",
      "Ensure hidden menu does not occupy any layout space"
    ],
    "mobile_nav_behavior": {
      ".nav-links": {
        "display": "none",
        "position": "absolute",
        "top": "100%",
        "left": "0",
        "width": "100%",
        "flex-direction": "column",
        "align-items": "center"
      },
      ".nav-links.active": {
        "display": "flex"
      }
    }
  },
  "javascript_rules": {
    "instructions": [
      "Hamburger button toggles only the 'active' class on .nav-links",
      "No inline styles",
      "No width or position manipulation via JavaScript"
    ]
  },
  "constraints": {
    "do_not_change": [
      "Desktop CSS",
      "Desktop navigation layout",
      "Desktop menu behavior",
      "Animations",
      "Accessibility fixes",
      "Performance optimizations"
    ]
  },
  "success_criteria": {
    "mobile": [
      "No right or left swipe possible",
      "Only vertical scrolling allowed",
      "Menu invisible until hamburger click",
      "Menu opens vertically (top-down)"
    ],
    "desktop": "Layout and behavior unchanged"
  }
}
```

---

## Prompt 6: Fixed Navbar on Mobile

```json
{
  "system_role": {
    "role": "Senior Frontend Engineer",
    "experience": "10+ years",
    "specialization": "Responsive navigation with fixed headers"
  },
  "context": {
    "project": "HTML, CSS, JavaScript website",
    "requirement": "Ensure navbar remains fixed on mobile exactly like desktop without changing desktop behavior"
  },
  "task": {
    "objective": "Make the navbar fixed on mobile view while preserving desktop layout and behavior",
    "files": ["css/style.css"]
  },
  "strict_scope_rules": {
    "desktop": {
      "status": "PROTECTED",
      "instruction": "Do NOT change any desktop styles or behavior"
    },
    "mobile": {
      "breakpoint": "max-width: 768px",
      "allowed_changes": "ONLY inside this breakpoint"
    }
  },
  "mobile_navbar_fix": {
    "instructions": [
      "Inside @media (max-width: 768px), ensure .navbar uses position: fixed",
      "Set top: 0, left: 0, width: 100%, and high z-index",
      "Ensure the navbar remains visible during vertical scroll",
      "Do NOT remove or alter sticky/fixed behavior on desktop"
    ]
  },
  "content_offset_fix": {
    "instructions": [
      "Ensure main page content is pushed down to avoid being hidden under the fixed navbar",
      "Add appropriate padding-top or margin-top to the main content only on mobile",
      "Padding value should match the navbar height"
    ]
  },
  "constraints": {
    "do_not_change": [
      "Desktop navbar behavior",
      "Desktop layout",
      "Mobile menu toggle logic",
      "Accessibility fixes",
      "Performance optimizations"
    ]
  },
  "success_criteria": {
    "mobile": [
      "Navbar stays fixed at the top during scroll",
      "Only vertical scrolling allowed",
      "Menu opens only on hamburger click",
      "No content hidden behind navbar"
    ],
    "desktop": "Unchanged fixed navbar behavior"
  }
}
```

---

## Summary

All prompts were focused on:
1. **Accessibility**: WCAG AA compliance, color contrast fixes
2. **Performance**: Lighthouse optimization, non-render-blocking resources
3. **Responsiveness**: Mobile fixes without affecting desktop
4. **Code Quality**: Clean, maintainable, production-ready code

Each prompt maintained strict constraints to preserve existing functionality while implementing improvements.
