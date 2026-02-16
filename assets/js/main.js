// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 800,
    once: true,
    offset: 50,
    easing: 'ease-out'
});

// Initialize Lucide Icons
lucide.createIcons();

// Typing Effect (only on homepage)
if (document.getElementById('typed')) {
    new Typed('#typed', {
        strings: ['Google Ads.', 'Meta Ads.', 'SEO Rankings.', 'Web UX.', 'B2B Leads.'],
        typeSpeed: 60,
        backSpeed: 40,
        loop: true
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        lucide.createIcons();
    });
}

if (mobileClose) {
    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        document.body.style.overflow = '';
    });
}

// Close mobile menu when clicking a link
if (mobileMenu) {
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            document.body.style.overflow = '';
        });
    });
}

// Counter Animation
const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            let current = 0;
            const step = target / 50;
            const decimal = target % 1 !== 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    entry.target.innerText = decimal ? current.toFixed(1) : Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.innerText = target;
                }
            };
            
            updateCounter();
            countObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.counter').forEach(counter => {
    countObserver.observe(counter);
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 30) {
            navbar.classList.add('glass', 'shadow-2xl');
        } else {
            navbar.classList.remove('glass', 'shadow-2xl');
        }
    }
});

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const button = contactForm.querySelector('button[type="submit"]');
        const originalHTML = button.innerHTML;
        
        // Show loading state
        button.innerHTML = '⏳ Sending...';
        button.disabled = true;
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success overlay
                const successOverlay = document.getElementById('success-overlay');
                if (successOverlay) {
                    successOverlay.classList.remove('hidden');
                    lucide.createIcons();
                }
                contactForm.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            alert('Submission failed. Please reach out via WhatsApp directly.');
        } finally {
            button.innerHTML = originalHTML;
            button.disabled = false;
            lucide.createIcons();
        }
    });
}

// Reset Form Function
function resetForm() {
    const overlay = document.getElementById('success-overlay');
    const form = document.getElementById('contact-form');
    
    if (overlay) {
        overlay.classList.add('hidden');
    }
    
    if (form) {
        form.reset();
        const button = form.querySelector('button[type="submit"]');
        if (button) {
            button.innerHTML = 'Request Free Audit <i data-lucide="zap" class="w-5 h-5"></i>';
            lucide.createIcons();
        }
    }
}

// Smooth scroll for anchor links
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

// Reinitialize icons after dynamic content loads
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});
