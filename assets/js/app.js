/* ===================================
   YEGA LINK LOGISTICS - MAIN APP JS
   =================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* ===== Loading Screen ===== */
    window.addEventListener('load', function () {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => loader.classList.add('hidden'), 500);
        }
    });

    /* ===== Sticky Header ===== */
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    /* ===== Mobile Menu Toggle ===== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ===== Smooth Scrolling for anchor links ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 90;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    /* ===== Back to Top Button ===== */
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===== Counter Animation ===== */
    const counters = document.querySelectorAll('[data-counter]');
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-counter'));
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current).toLocaleString() + suffix;
            }
        }, duration / steps);
    };

    /* ===== Scroll Reveal + Counters ===== */
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.hasAttribute('data-counter') && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    animateCounter(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    counters.forEach(el => observer.observe(el));

    /* ===== Button Ripple Effect ===== */
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    /* ===== Testimonials Slider ===== */
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = track.children;
        const totalCards = cards.length;

        const getVisibleCount = () => {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 992) return 2;
            return 3;
        };

        const updateSlider = () => {
            const visible = getVisibleCount();
            const maxIndex = Math.max(0, totalCards - visible);
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            const cardWidth = 100 / visible;
            track.style.transform = `translateX(-${currentIndex * cardWidth}%)`;
        };

        nextBtn.addEventListener('click', () => {
            const visible = getVisibleCount();
            const maxIndex = Math.max(0, totalCards - visible);
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            const visible = getVisibleCount();
            const maxIndex = Math.max(0, totalCards - visible);
            currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
            updateSlider();
        });

        // Auto-slide
        setInterval(() => {
            const visible = getVisibleCount();
            const maxIndex = Math.max(0, totalCards - visible);
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateSlider();
        }, 6000);

        window.addEventListener('resize', updateSlider);
    }

    /* ===== FAQ Accordion ===== */
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function () {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');
            // Close all
            document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
            // Open clicked one if it wasn't open
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* ===== Contact Form ===== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showSuccessModal({
                title: 'Message Sent!',
                message: 'Thanks for reaching out. Our team will respond within 24 hours.',
                showTracking: false
            });
            contactForm.reset();
        });
    }

    /* ===== Corporate Form ===== */
    const corporateForm = document.getElementById('corporateForm');
    if (corporateForm) {
        corporateForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showSuccessModal({
                title: 'Application Received!',
                message: 'Your corporate partnership application has been submitted. An account manager will contact you within 48 hours.',
                showTracking: false
            });
            corporateForm.reset();
        });
    }

    /* ===== Modal Close ===== */
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay || e.target.classList.contains('modal-close')) {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /* ===== Set Active Nav Link ===== */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});

/* ===== Global Helper: Show Success Modal ===== */
function showSuccessModal(options) {
    const overlay = document.getElementById('modalOverlay');
    if (!overlay) return;

    const titleEl = overlay.querySelector('.modal-title');
    const msgEl = overlay.querySelector('.modal-message');
    const trackingEl = overlay.querySelector('.modal-tracking');

    if (titleEl) titleEl.textContent = options.title || 'Success';
    if (msgEl) msgEl.textContent = options.message || 'Operation completed successfully.';

    if (trackingEl) {
        if (options.showTracking && options.trackingNumber) {
            trackingEl.style.display = 'block';
            const numberEl = trackingEl.querySelector('.number');
            if (numberEl) numberEl.textContent = options.trackingNumber;
        } else {
            trackingEl.style.display = 'none';
        }
    }

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/* ===== Generate Tracking Number ===== */
function generateTrackingNumber() {
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    return `YL${year}${random}`;
}
