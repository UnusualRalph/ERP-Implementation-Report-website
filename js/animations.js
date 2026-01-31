/**
 * Professional Animations & Interactions
 * ERP Implementation Report - ABC Holdings
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all animations
    initScrollAnimations();
    initScrollProgress();
    initBackToTop();
    initSmoothScroll();
    initParallaxEffects();
    initTypewriterEffect();
});

/**
 * Intersection Observer for scroll-triggered animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('section, .animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay for multiple elements
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * Scroll Progress Indicator
 */
function initScrollProgress() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.prepend(progressBar);

    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = `${Math.min(scrolled, 100)}%`;
    });
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    // Create button element
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Subtle parallax effect for images
 */
function initParallaxEffects() {
    const images = document.querySelectorAll('main img');

    if (images.length === 0) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                images.forEach(img => {
                    const rect = img.getBoundingClientRect();
                    const windowHeight = window.innerHeight;

                    if (rect.top < windowHeight && rect.bottom > 0) {
                        const scrollPercent = (windowHeight - rect.top) / (windowHeight + rect.height);
                        const translateY = (scrollPercent - 0.5) * 20;
                        img.style.transform = `translateY(${translateY}px)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Typewriter effect for main headings (optional, activated by class)
 */
function initTypewriterEffect() {
    const typewriterElements = document.querySelectorAll('.typewriter');

    typewriterElements.forEach(el => {
        const text = el.textContent;
        el.textContent = '';
        el.style.borderRight = '2px solid var(--primary-color)';

        let charIndex = 0;
        const typeSpeed = 50;

        function type() {
            if (charIndex < text.length) {
                el.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(type, typeSpeed);
            } else {
                // Remove cursor after typing
                setTimeout(() => {
                    el.style.borderRight = 'none';
                }, 1000);
            }
        }

        // Start typing when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    type();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(el);
    });
}

/**
 * Enhanced hover effects for navigation
 */
document.querySelectorAll('nav.top-nav a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/**
 * Form field animations
 */
document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement?.classList.add('field-focused');
    });

    field.addEventListener('blur', function() {
        this.parentElement?.classList.remove('field-focused');
    });
});

/**
 * Page transition effect
 */
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});

/**
 * Add subtle animation to TOC items on hover
 */
document.querySelectorAll('.toc-list a').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const arrow = this.querySelector('.arrow');
        if (arrow) {
            arrow.style.transform = 'translateX(5px)';
        }
    });
});
