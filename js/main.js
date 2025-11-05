// Initialize animations when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP animations
    initGSAPAnimations();
    
    // Initialize Lottie animations
    initLottieAnimations();
    
    // Initialize mobile menu functionality
    initMobileMenu();
    
    // Initialize navbar scroll effect
    initNavbarScroll();
    
    // Initialize smooth scrolling for anchor links
    initSmoothScroll();
    
    // Initialize stats counter
    initStatsCounter();
    
    // Initialize newsletter section animation
    initNewsletterAnimation();
});

// GSAP Animations
function initGSAPAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Create a timeline for hero section animations
    const heroTl = gsap.timeline();
    
    heroTl.from('.hero-badge', { 
        opacity: 0, 
        y: -20, 
        duration: 0.6, 
        ease: 'power3.out' 
    })
    .from('.hero-content h1', { 
        opacity: 0, 
        y: 50, 
        duration: 0.8, 
        ease: 'power3.out' 
    }, "-=0.2")
    .from('.hero-content p', { 
        opacity: 0, 
        y: 30, 
        duration: 0.8, 
        ease: 'power3.out' 
    }, "-=0.4")
    .from('.hero-cta', { 
        opacity: 0, 
        y: 30, 
        duration: 0.8, 
        ease: 'power3.out' 
    }, "-=0.4")
    .from('.hero-image', { 
        opacity: 0, 
        x: 50, 
        duration: 1, 
        ease: 'power3.out' 
    }, "-=0.6")
    .from('.social-proof', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    }, "-=0.4");
    
    // Animate the underline effect for "Learn" text
    gsap.to('.text-gradient-underline', {
        backgroundSize: '100% 6px',
        duration: 1.2,
        ease: 'power2.out',
        delay: 1
    });
    
    // Features section animations (on scroll)
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });

    // Animate feature badges
    gsap.from('.features-badge', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
    });
    
    // Stats section animations
    gsap.from('.stats-badge', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.from('.stats-title', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.stat-card', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });
    
    // How it works section animations
    gsap.from('.how-it-works-badge', {
        scrollTrigger: {
            trigger: '.how-it-works-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.from('.how-it-works-title', {
        scrollTrigger: {
            trigger: '.how-it-works-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.step-card', {
        scrollTrigger: {
            trigger: '.how-it-works-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.dashboard-preview', {
        scrollTrigger: {
            trigger: '.dashboard-preview',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Testimonials section animations
    gsap.from('.testimonials-badge', {
        scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.from('.testimonials-title', {
        scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    // Contact section animations
    gsap.from('.contact-badge', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: 'power3.out'
    });
    
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Floating animation for hero image
    gsap.to('.hero-image', {
        y: 15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
    });
}

// Lottie Animations
function initLottieAnimations() {
    // Hero section Lottie animation
    if (document.querySelector('#hero-lottie')) {
        lottie.loadAnimation({
            container: document.querySelector('#hero-lottie'),
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'https://assets10.lottiefiles.com/packages/lf20_ksybu6ur.json' // Education/Learning themed animation
        });
    }
    
    // Features section Lottie animations
    const featureLottieContainers = document.querySelectorAll('.feature-lottie');
    
    const featureLottiePaths = [
        'https://assets9.lottiefiles.com/packages/lf20_5tl1xxnz.json', // Brain/Cognitive Learning
        'https://assets2.lottiefiles.com/private_files/lf30_gcroxmjx.json', // Adaptive Learning
        'https://assets3.lottiefiles.com/packages/lf20_odzgx6rp.json'  // Progress/Analytics
    ];
    
    featureLottieContainers.forEach((container, index) => {
        if (container) {
            lottie.loadAnimation({
                container: container,
                renderer: 'svg',
                loop: true,
                autoplay: true,
                path: featureLottiePaths[index % featureLottiePaths.length]
            });
        }
    });
    
    // Dashboard preview animation
    if (document.querySelector('#dashboard-lottie')) {
        lottie.loadAnimation({
            container: document.querySelector('#dashboard-lottie'),
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'https://assets5.lottiefiles.com/packages/lf20_AMBEWz.json' // Education dashboard animation
        });
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const menuButton = document.querySelector('#mobile-menu-button');
    const mobileMenu = document.querySelector('#mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            const expanded = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', !expanded);
            
            if (expanded) {
                // Close menu with animation
                gsap.to(mobileMenu, {
                    opacity: 0,
                    y: -20,
                    duration: 0.3,
                    ease: 'power2.in',
                    onComplete: () => {
                        mobileMenu.classList.add('hidden');
                    }
                });
            } else {
                // Open menu with animation
                mobileMenu.classList.remove('hidden');
                gsap.fromTo(mobileMenu, 
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
                );
            }
        });
    }
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('bg-white', 'shadow-md');
                navbar.classList.remove('bg-transparent');
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('bg-white', 'shadow-md');
                navbar.classList.add('bg-transparent');
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed navbar
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('#mobile-menu');
                const menuButton = document.querySelector('#mobile-menu-button');
                
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    menuButton.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
}

// Stats counter animation
function initStatsCounter() {
    const statValues = document.querySelectorAll('.stat-value');
    
    statValues.forEach(statValue => {
        const target = parseInt(statValue.getAttribute('data-target'), 10);
        
        ScrollTrigger.create({
            trigger: statValue,
            start: 'top 80%',
            onEnter: () => {
                let startValue = 0;
                const duration = 2000;
                const increment = target / (duration / 16); // 60fps
                
                const counter = setInterval(() => {
                    startValue += increment;
                    
                    if (startValue >= target) {
                        statValue.textContent = target.toLocaleString();
                        clearInterval(counter);
                    } else {
                        statValue.textContent = Math.floor(startValue).toLocaleString();
                    }
                }, 16);
            },
            once: true
        });
    });
}

// Newsletter section animation
function initNewsletterAnimation() {
    ScrollTrigger.create({
        trigger: '.newsletter-section',
        start: 'top 80%',
        onEnter: () => {
            gsap.to('.newsletter-section', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        },
        once: true
    });
}