document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 245, 225, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(255, 77, 109, 0.05)';
        } else {
            navbar.style.background = 'rgba(255, 245, 225, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Intersection Observer for scroll animations (fade-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach(el => {
        scrollObserver.observe(el);
    });

    // Simple Parallax Effect on Scroll
    const parallaxElements = document.querySelectorAll('.parallax-el');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        parallaxElements.forEach(el => {
            let speed = el.getAttribute('data-speed') || 1;
            // Limit parallax range for better UX
            if(scrollY < window.innerHeight * 3) {
                el.style.transform = `translateY(${scrollY * speed * 0.1}px)`;
            }
        });
    });
});
