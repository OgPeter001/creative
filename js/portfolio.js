// ==========================================
// PORTFOLIO PAGE JAVASCRIPT
// Creative Nest Media
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // PORTFOLIO DATA - 8 Projects from PDF pages 7-10
    // ==========================================
    const portfolioData = {
        galleria: {
            title: "Galleria Supermarket",
            category: "Print & Digital Marketing",
            description: "Complete marketing campaign for Galleria Supermarket including promotional flyers, digital advertisements, and seasonal campaign materials. We created eye-catching visuals that drove foot traffic and increased brand awareness.",
            images: [
                "assets/portfolio/galeslide1.jpg",
                "assets/portfolio/galeslide2.jpg",
                "assets/portfolio/galeslide3.jpg",
                "assets/portfolio/galeslide4.jpg",
                "assets/portfolio/galeslide5.jpg"
            ]
        },
        cfao: {
            title: "CFAO Mobility",
            category: "Campaign Management",
            description: "Multi-platform campaign for CFAO Mobility featuring Ford and VW brands. Our work included service promotions, product launches, and recall campaigns with professional photography and compelling copy.",
            images: [
                "assets/portfolio/cfaoslide1.jpg",
                "assets/portfolio/cfaoslide2.jpg",
                "assets/portfolio/cfaoslide3.jpg",
                "assets/portfolio/cfaoslide4.jpg",
            ]
        },
        zamtel: {
            title: "Zamtel",
            category: "Social Media Marketing",
            description: "Vibrant social media campaign for Zamtel's 'Come Home' initiative. We created engaging visuals for Super Cheza, Green Thursday, and Woza Weekend promotions that resonated with the Zambian audience.",
            images: [
                "assets/portfolio/zamtelslide1.jpg",
                "assets/portfolio/zamtelslide2.jpg",
                "assets/portfolio/zamtelslide3.jpg",
                "assets/portfolio/zamtelslide4.jpg",
                "assets/portfolio/zamtelslide5.jpg",
            ]
        },
        advita: {
            title: "Advita Real Estate",
            category: "Brand Development",
            description: "Comprehensive branding and marketing for Advita Real Estate. From International Women's Day campaigns to property listings, we established a trustworthy and professional brand identity.",
            images: [
                "assets/portfolio/advitaslide1.jpg",
                "assets/portfolio/advitaslide2.jpg",
                "assets/portfolio/advitaslide3.jpg",
                "assets/portfolio/advitaslide4.jpg",
                "assets/portfolio/advitaslide5.jpg",
            ]
        },
        lamasat: {
            title: "Lamasat International",
            category: "Print & Product Design",
            description: "Product marketing materials for Lamasat International including paint products, tiles, and irrigation solutions. Our designs highlighted product benefits with professional layouts and compelling visuals.",
            images: [
                "assets/portfolio/lamasatslide1.jpg",
                "assets/portfolio/lamasatslide2.jpg",
                "assets/portfolio/lamasatslide3.jpg",
                "assets/portfolio/lamasatslide4.jpg",
                "assets/portfolio/lamasatslide5.jpg",
            ]
        },
        yakhuzu: {
            title: "Yakhuzu Car Hire",
            category: "Brand Identity & Marketing",
            description: "Complete brand identity and marketing campaign for Yakhuzu Car Hire. We created memorable visuals showcasing affordable rates, reliable service, and professional customer experience.",
            images: [
                "assets/portfolio/yakhuzaslide1.jpg",
                "assets/portfolio/yakhuzaslide2.jpg",
                "assets/portfolio/yakhuzaslide3.jpg",
                "assets/portfolio/yakhuzaslide4.jpg",
            ]
        },
        nucrest: {
            title: "Nucrest Academy",
            category: "Educational Marketing",
            description: "School admission campaigns and educational marketing for Nucrest Academy. Our colorful, engaging designs appealed to parents and students alike, highlighting the school's facilities and academic excellence.",
            images: [
                "assets/portfolio/nurseryslide1.jpg",
                "assets/portfolio/nurseryslide2.jpg",
                "assets/portfolio/nurseryslide3.jpg",
                "assets/portfolio/nurseryslide4.jpg",
            ]
        },
        diamond: {
            title: "Diamond Equity",
            category: "Real Estate Marketing",
            description: "Real estate marketing campaign for Diamond Equity featuring renovation services, plot sales, and housing development projects. Professional visuals that built trust and drove inquiries.",
            images: [
                "assets/portfolio/otherworks1.jpg",
                "assets/portfolio/otherworks2.jpg",
                "assets/portfolio/otherworks3.jpg",
                "assets/portfolio/otherworks4.jpg",
                "assets/portfolio/otherworks5.jpg",
                "assets/portfolio/otherworks6.jpg",
                "assets/portfolio/otherworks7.jpg",
                "assets/portfolio/otherworks8.jpg",
                "assets/portfolio/otherworks9.jpg"
            ]
        }
    };

    // ==========================================
    // MODAL ELEMENTS
    // ==========================================
    const modal = document.getElementById('portfolioModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');
    const slideshowWrapper = document.getElementById('slideshowWrapper');
    const slideshowDots = document.getElementById('slideshowDots');
    const closeBtn = document.querySelector('.modal-close');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentSlide = 0;
    let currentProject = null;
    let totalSlides = 0;

    // ==========================================
    // OPEN MODAL FUNCTION
    // ==========================================
    function openModal(projectKey) {
        currentProject = portfolioData[projectKey];
        if (!currentProject) return;
        
        // Set content
        modalTitle.textContent = currentProject.title;
        modalCategory.textContent = currentProject.category;
        modalDescription.textContent = currentProject.description;
        
        // Build slideshow
        buildSlideshow(currentProject.images);
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Reset to first slide
        currentSlide = 0;
        updateSlideshow();
    }

    // ==========================================
    // BUILD SLIDESHOW
    // ==========================================
    function buildSlideshow(images) {
        // Clear existing
        slideshowWrapper.innerHTML = '';
        slideshowDots.innerHTML = '';
        
        totalSlides = images.length;
        
        // Create slides
        images.forEach((imgSrc, index) => {
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.innerHTML = `<img src="${imgSrc}" alt="Slide ${index + 1}">`;
            slideshowWrapper.appendChild(slide);
            
            // Create dot
            const dot = document.createElement('span');
            dot.className = 'dot';
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlideshow();
            });
            slideshowDots.appendChild(dot);
        });
    }

    // ==========================================
    // UPDATE SLIDESHOW
    // ==========================================
    function updateSlideshow() {
        // Move wrapper
        slideshowWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        const dots = slideshowDots.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    // ==========================================
    // NAVIGATION FUNCTIONS
    // ==========================================
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlideshow();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlideshow();
    }

    // ==========================================
    // CLOSE MODAL
    // ==========================================
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // ==========================================
    // EVENT LISTENERS
    // ==========================================
    
    // Open modal on "See More" click
    document.querySelectorAll('.btn-see-more').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.portfolio-card');
            const projectKey = card.dataset.project;
            openModal(projectKey);
        });
    });

    // Close modal
    closeBtn.addEventListener('click', closeModal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Navigation buttons
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (modal.style.display === 'block') {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    slideshowWrapper.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    slideshowWrapper.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left, go next
            } else {
                prevSlide(); // Swipe right, go prev
            }
        }
    }

    // ==========================================
    // ANIMATION ON SCROLL
    // ==========================================
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Set initial state and observe
    portfolioCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });

    console.log('🎨 Portfolio page loaded successfully!');
});