/**
 * Dark Mode Toggle
 * Toggles dark mode class on document.documentElement and saves preference to localStorage
 */
(function() {
    'use strict';

    const darkModeToggle = document.getElementById('darkModeToggle');
    const toggleIcon = document.getElementById('toggleIcon');
    const htmlElement = document.documentElement;

    // Initialize theme from localStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark');
        if (toggleIcon) {
            toggleIcon.textContent = '☀️';
        }
        if (darkModeToggle) {
            darkModeToggle.setAttribute('aria-label', 'Switch to light mode');
        }
    } else {
        htmlElement.classList.remove('dark');
        if (toggleIcon) {
            toggleIcon.textContent = '🌙';
        }
        if (darkModeToggle) {
            darkModeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // Dark mode toggle event handler
    if (darkModeToggle && toggleIcon) {
        darkModeToggle.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            
            if (htmlElement.classList.contains('dark')) {
                toggleIcon.textContent = '☀️';
                darkModeToggle.setAttribute('aria-label', 'Switch to light mode');
                localStorage.setItem('theme', 'dark');
            } else {
                toggleIcon.textContent = '🌙';
                darkModeToggle.setAttribute('aria-label', 'Switch to dark mode');
                localStorage.setItem('theme', 'light');
            }
        });
    }
})();

/**
 * Mobile Menu Toggle
 * Handles mobile navigation menu visibility and hamburger icon animation
 */
(function() {
    'use strict';

    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburgerSpans = mobileMenuToggle?.querySelectorAll('span');
    
    if (!mobileMenuToggle || !mobileMenu) return;

    mobileMenuToggle.addEventListener('click', () => {
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        
        mobileMenu.classList.toggle('hidden');
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        
        // Animate hamburger icon
        if (hamburgerSpans && hamburgerSpans.length === 3) {
            if (!isExpanded) {
                hamburgerSpans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                hamburgerSpans[1].style.opacity = '0';
                hamburgerSpans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                hamburgerSpans[0].style.transform = '';
                hamburgerSpans[1].style.opacity = '';
                hamburgerSpans[2].style.transform = '';
            }
        }
    });

    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            if (hamburgerSpans && hamburgerSpans.length === 3) {
                hamburgerSpans[0].style.transform = '';
                hamburgerSpans[1].style.opacity = '';
                hamburgerSpans[2].style.transform = '';
            }
        });
    });
})();

/**
 * Smooth Scroll for Anchor Links
 * Implements smooth scrolling behavior for navigation links
 */
(function() {
    'use strict';

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('nav')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
})();
