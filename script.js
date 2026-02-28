/**
 * ZIONLAB PREMIUM FUNNEL - JAVASCRIPT
 * Features:
 * - Dynamic Sticky Header
 * - Scroll Reveal Animations (Intersection Observer)
 * - Smooth Anchor Scrolling
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ============================================
    // 1. DYNAMIC STICKY HEADER
    // ============================================
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // When scrolled down, make header fixed and dark
            header.style.position = 'fixed';
            header.style.background = 'rgba(46, 46, 46, 0.95)'; // ZionLab Dark Gray with opacity
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            header.style.padding = '1rem 0';
        } else {
            // At the very top, keep it transparent over the gradient
            header.style.position = 'absolute';
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
            header.style.boxShadow = 'none';
            header.style.padding = '1.5rem 0';
        }
    });

    // ============================================
    // 2. SCROLL REVEAL ANIMATIONS
    // ============================================
    // Set up the Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the CSS animation
                entry.target.classList.add('reveal-visible');
                // Stop observing once it has animated so it doesn't repeat
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Grab all elements we want to animate on scroll
    const elementsToReveal = document.querySelectorAll(
        '.offer-row, .dark-card, .pillar-card, .section-title, .banner-text'
    );

    // Add the hidden class initially and start observing
    elementsToReveal.forEach((el, index) => {
        el.classList.add('reveal-hidden');
        
        // Add slight transition delays for grid items (like testimonials and pillars)
        if (el.classList.contains('dark-card') || el.classList.contains('pillar-card')) {
            el.style.transitionDelay = `${index * 0.1}s`;
        }
        
        scrollObserver.observe(el);
    });

    // ============================================
    // 3. SMOOTH SCROLLING FOR NAV LINKS
    // ============================================
    // Fallback for browsers that don't fully support CSS scroll-behavior: smooth
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Calculate offset to account for the sticky header height
                    const headerHeight = header.offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
  
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});