/* ===== MOBILE MENU ===== */
const burgerBtn = document.getElementById('burgerBtn');
const headerNav = document.getElementById('headerNav');

if (burgerBtn && headerNav) {
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        headerNav.classList.toggle('open');
        document.body.style.overflow = headerNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    headerNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            headerNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Mobile dropdown toggle
    document.querySelectorAll('.menu-item-has-children > a').forEach(item => {
        item.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.parentElement.classList.toggle('open');
            }
        });
    });
}

/* ===== HEADER SCROLL SHADOW ===== */
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
    } else {
        header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
});

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===== STATS COUNTER ANIMATION ===== */
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                const duration = 2000;
                const step = Math.max(1, Math.floor(target / 60));
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + (target === 98 ? '%' : '+');
                        return;
                    }
                    el.textContent = current + '+';
                    requestAnimationFrame(updateCounter);
                };
                updateCounter();
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}
animateCounters();

/* ===== TESTIMONIALS SLIDER ===== */
const slider = document.getElementById('testimonialsSlider');
const prevBtn = document.getElementById('testPrev');
const nextBtn = document.getElementById('testNext');
const dotsContainer = document.getElementById('testDots');

if (slider && prevBtn && nextBtn && dotsContainer) {
    const cards = slider.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let visibleCount = getVisibleCount();

    function getVisibleCount() {
        if (window.innerWidth <= 768) return 1;
        return 3;
    }

    function updateSlider() {
        visibleCount = getVisibleCount();
        const totalPages = Math.max(1, cards.length - visibleCount + 1);

        // Create dots
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('div');
            dot.classList.add('testimonials__dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        }

        // Move slider
        const offset = -currentIndex * (100 / visibleCount);
        slider.style.transform = `translateX(${offset}%)`;

        // Update buttons
        prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        nextBtn.style.opacity = currentIndex >= totalPages - 1 ? '0.3' : '1';
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) { currentIndex--; updateSlider(); }
    });
    nextBtn.addEventListener('click', () => {
        const maxIndex = Math.max(0, cards.length - visibleCount);
        if (currentIndex < maxIndex) { currentIndex++; updateSlider(); }
    });

    window.addEventListener('resize', updateSlider);
    updateSlider();

    // Auto slide
    setInterval(() => {
        const maxIndex = Math.max(0, cards.length - visibleCount);
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSlider();
    }, 5000);
}

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-item__question').forEach(q => {
    q.addEventListener('click', function() {
        const item = this.parentElement;
        const isActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));

        // Toggle current
        if (!isActive) item.classList.add('active');
    });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Отправка...';
        btn.disabled = true;

        // Simulate sending (in production, use fetch to send to email/backend)
        setTimeout(() => {
            btn.textContent = '✓ Отправлено!';
            btn.style.background = '#22c55e';
            btn.style.borderColor = '#22c55e';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 1500);
    });
}

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
