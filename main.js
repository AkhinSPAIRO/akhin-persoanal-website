document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Logic
    const loader = document.getElementById('loader');
    const progressBar = document.querySelector('.progress');
    
    let progressValue = 0;
    const interval = setInterval(() => {
        progressValue += Math.random() * 15;
        if (progressValue >= 100) {
            progressValue = 100;
            progressBar.style.width = `${progressValue}%`;
            clearInterval(interval);
            
            setTimeout(() => {
                loader.classList.add('hidden');
                initAnimations();
            }, 400); // Wait a bit after 100%
        } else {
            progressBar.style.width = `${progressValue}%`;
        }
    }, 50);

    // 2. Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Slight delay for the outline for a fluid effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    // Hover effects for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '50px';
            cursorOutline.style.height = '50px';
            cursorOutline.style.backgroundColor = 'rgba(0, 243, 255, 0.1)';
            cursorOutline.style.borderColor = 'transparent';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '30px';
            cursorOutline.style.height = '30px';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorOutline.style.borderColor = 'var(--accent-glow)';
        });
    });

    // 3. Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Reveal Animations on Scroll
    function initAnimations() {
        // Animate elements visible on load
        const initialElements = document.querySelectorAll('.fade-up');
        initialElements.forEach((el, index) => {
            // Only animate elements in the viewport initially (e.g., hero section)
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                setTimeout(() => {
                    el.classList.add('visible');
                }, index * 150); // Staggered delay
            }
        });
    }

    // Scroll reveal observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up:not(.hero .fade-up)');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

});
