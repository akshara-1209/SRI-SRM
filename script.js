
// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for navigation links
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

// Copy phone number to clipboard and show notification
function copyPhoneToClipboard(phoneNumber) {
    const cleanNumber = phoneNumber.replace(/[^\d+]/g, '');
    
    navigator.clipboard.writeText(cleanNumber).then(() => {
        showNotification('Phone number copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy number');
    });
}

// Show notification
function showNotification(message) {
    const existing = document.querySelector('.copy-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {

    // Click handlers for phone numbers
    document.querySelectorAll('.clickable-phone').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const phoneNumber = this.getAttribute('data-phone') || this.textContent.trim();
            copyPhoneToClipboard(phoneNumber);
            
            setTimeout(() => {
                window.location.href = `tel:${phoneNumber.replace(/[^\d+]/g, '')}`;
            }, 500);
        });
    });

    /* ===============================
       WHATSAPP POPUP (5 TIMES ONLY)
       =============================== */
    const whatsappIcon = document.querySelector('.whatsapp-icon');
    let popupCount = 0;

    if (whatsappIcon) {
        const popupInterval = setInterval(() => {
            whatsappIcon.style.animation = 'popupBounce 0.6s ease-in-out';

            setTimeout(() => {
                whatsappIcon.style.animation = 'none';
            }, 600);

            popupCount++;

            if (popupCount === 5) {
                clearInterval(popupInterval);
            }
        }, 1200);
    }
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.body.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.body.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    // Swipe removed
}

// Intersection Observer for fade-in animations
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

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe contact cards
document.querySelectorAll('.contact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Auto image slideshow
let currentSlide = 0;
const slides = document.querySelectorAll('.gallery-image');

setInterval(() => {
    if (slides.length > 0) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
}, 3000);
