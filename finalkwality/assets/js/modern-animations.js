// Modern Kwality Wall's Website Animations & Interactions

document.addEventListener('DOMContentLoaded', function() {
    
    // Loading Screen - Faster
    const loading = document.querySelector('.loading');
    if (loading) {
        setTimeout(() => {
            loading.classList.add('fade-out');
            setTimeout(() => loading.remove(), 300);
        }, 500);
    }

    // Create floating ice cream icons (reduced for performance)
    createFloatingIcons();
    
    // Initialize all animations with performance optimization
    initScrollAnimations();
    initNavbarScroll();
    initTypewriter();
    initRippleEffect();
    initTestimonialSlider();
    initNewsletterForm();
    
    // Performance optimizations
    optimizePerformance();
    
    // Smooth scrolling for anchor links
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
});

// Create floating ice cream icons (optimized)
function createFloatingIcons() {
    // Reduce icons for better performance
    const icons = ['🍦', '🍨', '🧁', '🍰'];
    const container = document.createElement('div');
    container.className = 'floating-icons';
    
    // Only create 4 icons instead of 8
    for (let i = 0; i < 4; i++) {
        const icon = document.createElement('div');
        icon.className = 'floating-icon';
        icon.textContent = icons[i];
        icon.style.left = `${20 + i * 20}%`;
        icon.style.animationDelay = `${-i * 5}s`;
        container.appendChild(icon);
    }
    
    document.body.appendChild(container);
}

// Enhanced scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.classList.add('animate');
                    
                    // Enhanced stagger animation for different elements
                    if (entry.target.classList.contains('stagger-parent')) {
                        const children = entry.target.querySelectorAll('.stagger-child');
                        children.forEach((child, index) => {
                            setTimeout(() => {
                                child.classList.add('animate');
                            }, index * 100);
                        });
                    }
                    
                    // Testimonial card animation
                    if (entry.target.classList.contains('testimonial-card')) {
                        setTimeout(() => {
                            entry.target.classList.add('animate');
                        }, 200);
                    }
                    
                    // Stats counter animation
                    if (entry.target.classList.contains('stats-counter')) {
                        animateCounter(entry.target);
                    }
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.fade-in, .about-content, .about-image, .testimonial-card, .stats-counter, .product-item'
    );
    
    animateElements.forEach(el => observer.observe(el));
}

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target') || element.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.getAttribute('data-suffix') || '');
    }, 16);
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.kw-header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Typewriter effect
function initTypewriter() {
    const typewriterElement = document.querySelector('.typewriter');
    if (!typewriterElement) return;
    
    const text = typewriterElement.textContent;
    typewriterElement.textContent = '';
    
    setTimeout(() => {
        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                typewriterElement.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
                // Remove cursor after typing is complete
                setTimeout(() => {
                    typewriterElement.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    }, 2000);
}

// Button ripple effect
function initRippleEffect() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Testimonial slider
function initTestimonialSlider() {
    const testimonials = [
        {
            text: "Best ice cream in town! The flavors are incredible and the service is amazing.",
            author: "Sarah Johnson",
            rating: 5
        },
        {
            text: "Kwality Wall's has been our family favorite for years. Quality never disappoints!",
            author: "Mike Chen",
            rating: 5
        },
        {
            text: "The cakes are absolutely delicious. Perfect for every celebration!",
            author: "Emma Wilson",
            rating: 5
        }
    ];
    
    const container = document.querySelector('.testimonial-container');
    if (!container) return;
    
    let currentIndex = 0;
    
    function createTestimonialCard(testimonial, index) {
        return `
            <div class="testimonial-card ${index === 0 ? 'active' : ''}" data-index="${index}">
                <div class="stars mb-3">
                    ${'★'.repeat(testimonial.rating)}
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <h6 class="testimonial-author mt-3">- ${testimonial.author}</h6>
            </div>
        `;
    }
    
    container.innerHTML = testimonials.map(createTestimonialCard).join('');
    
    // Auto-rotate testimonials
    setInterval(() => {
        const cards = container.querySelectorAll('.testimonial-card');
        cards[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % testimonials.length;
        cards[currentIndex].classList.add('active');
    }, 4000);
}

// Newsletter form
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    const input = form.querySelector('.newsletter-input');
    
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = input.value.trim();
        
        if (email && isValidEmail(email)) {
            // Simulate subscription
            input.value = 'Thank you for subscribing!';
            input.style.color = '#fff';
            setTimeout(() => {
                input.value = '';
                input.style.color = '';
            }, 3000);
        } else {
            input.style.borderColor = '#ff6b6b';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 2000);
        }
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add CSS for ripple effect
const rippleCSS = `
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
}

@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;

const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
    // Scroll-based animations can be added here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Preload critical images
function preloadImages() {
    const criticalImages = [
        '/KwalityWallss/assets/img/kwality-walls-frozen-desserts-and-ice-cream-shop-thane-west-thane-ice-cream-home-delivery-1ckhoyppdb.avif',
        '/KwalityWallss/assets/img/kwality-walls-ice-cream-distributor.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadImages();

// Performance optimization function
function optimizePerformance() {
    // Reduce animation frequency on slower devices
    const isSlowDevice = navigator.hardwareConcurrency < 4 || navigator.deviceMemory < 4;
    
    if (isSlowDevice) {
        // Disable heavy animations on slow devices
        const style = document.createElement('style');
        style.textContent = `
            .floating-icon { display: none !important; }
            .kenburns { animation: none !important; }
            * { transition-duration: 0.2s !important; }
        `;
        document.head.appendChild(style);
    }
    
    // Optimize scroll performance
    let ticking = false;
    function updateScrollEffects() {
        // Batch scroll updates
        if (!ticking) {
            requestAnimationFrame(() => {
                // Your scroll effects here
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Use passive event listeners
    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    
    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
    
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}
