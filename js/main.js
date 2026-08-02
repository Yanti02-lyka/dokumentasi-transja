// ===================================
// NEOBRUTALISM INTERACTIONS - TRANSJA
// ===================================

// Smooth scroll untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Animasi saat scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observasi semua card dan section
document.querySelectorAll('.feature-card, .about-card, .tech-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Efek klik pada tombol dengan efek "press"
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', function() {
        this.style.transform = 'translate(4px, 4px)';
        this.style.boxShadow = '0px 0px 0px 0px var(--black)';
    });
    
    btn.addEventListener('mouseup', function() {
        this.style.transform = 'translate(2px, 2px)';
        this.style.boxShadow = '2px 2px 0px 0px var(--black)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.boxShadow = '';
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 0 var(--black)';
    }
    
    lastScroll = currentScroll;
});

// Console log untuk developer
console.log('%c🚛 Transja - Dokumentasi Aplikasi', 'color: #ef4444; font-size: 20px; font-weight: bold;');
console.log('%cSistem Timesheet Pekerjaan Harian', 'color: #3b82f6; font-size: 14px;');
console.log('%cDibuat dengan ❤️ menggunakan Laravel', 'color: #10b981; font-size: 12px;');