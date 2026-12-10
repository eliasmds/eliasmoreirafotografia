// ===== NAVIGATION MENU =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active', isActive);
        hamburger.setAttribute('aria-expanded', String(isActive));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ===== FADE IN ANIMATIONS ON SCROLL =====
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document
        .querySelectorAll('.portfolio-item, .service-card, .about-content, .contact-content')
        .forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
}

// ===== NAVBAR SHADOW & ACTIVE SECTION LINK ON SCROLL =====
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section[id]');

window.addEventListener(
    'scroll',
    () => {
        const scrollTop = window.scrollY;

        if (navbar) {
            navbar.style.boxShadow =
                scrollTop > 100
                    ? '0 2px 20px rgba(0, 0, 0, 0.15)'
                    : '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        let current = '';
        sections.forEach((section) => {
            if (scrollTop >= section.offsetTop - 200) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute('href') || '';
            if (href.startsWith('#')) {
                link.classList.toggle('active', href.slice(1) === current);
            }
        });
    },
    { passive: true }
);

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.classList.add('ripple');

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});
