/* ==========================================
   CREATIVE NEST MEDIA - PRICING PAGE SCRIPTS
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // PACKAGE TOGGLE FUNCTIONALITY
    // ==========================================
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const digitalPackages = document.getElementById('digital-packages');
    const brandingPackages = document.getElementById('branding-packages');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            toggleBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the package type
            const packageType = this.getAttribute('data-package');
            
            // Show/hide appropriate packages with fade effect
            if (packageType === 'digital') {
                brandingPackages.classList.remove('active');
                setTimeout(() => {
                    digitalPackages.classList.add('active');
                }, 50);
            } else {
                digitalPackages.classList.remove('active');
                setTimeout(() => {
                    brandingPackages.classList.add('active');
                }, 50);
            }
        });
    });

    // ==========================================
    // PRICING CARD HOVER EFFECTS (Mobile Touch Support)
    // ==========================================
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-hover');
        }, {passive: true});
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-hover');
            }, 300);
        }, {passive: true});
    });

    // ==========================================
    // SMOOTH SCROLL FOR GET STARTED BUTTONS
    // ==========================================
    const packageButtons = document.querySelectorAll('.btn-package');
    
    packageButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Check if it's an anchor link
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ==========================================
    // ANIMATION ON SCROLL
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe pricing cards
    pricingCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add animate-in class styling dynamically
    const style = document.createElement('style');
    style.textContent = `
        .pricing-card.animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .pricing-card.featured.animate-in {
            transform: scale(1.05) translateY(0) !important;
        }
        
        @media (max-width: 1024px) {
            .pricing-card.featured.animate-in {
                transform: scale(1) translateY(0) !important;
            }
        }
    `;
    document.head.appendChild(style);

    console.log('Pricing page scripts loaded successfully');
});