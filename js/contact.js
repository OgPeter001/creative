// ==========================================
// CONTACT PAGE JAVASCRIPT
// Creative Nest Media
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // CONTACT FORM HANDLING
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        // Check if form was just submitted (Formspree redirects back)
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('submitted')) {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Clean up URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }
        
        // Add loading state on submit
        contactForm.addEventListener('submit', function(e) {
            const submitBtn = contactForm.querySelector('.btn-submit');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Formspree will handle the actual submission
            // Page will redirect to Formspree's thank you page or your custom URL
        });
    }
    
    // ==========================================
    // ANIMATION ON SCROLL
    // ==========================================
    
    // Animate contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    contactCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
    
    // Animate form wrapper
    const formWrapper = document.querySelector('.form-wrapper');
    
    if (formWrapper) {
        const formObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        formWrapper.style.opacity = '0';
        formWrapper.style.transform = 'translateY(40px)';
        formWrapper.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        formObserver.observe(formWrapper);
    }
    
    // Animate map section
    const mapContainer = document.querySelector('.map-container');
    
    if (mapContainer) {
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        mapContainer.style.opacity = '0';
        mapContainer.style.transform = 'translateY(30px)';
        mapContainer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        mapObserver.observe(mapContainer);
    }
    
    // ==========================================
    // INPUT ANIMATIONS
    // ==========================================
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
    });
    
    console.log('📞 Contact page loaded successfully!');
});