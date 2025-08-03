// Modern Music Digital Theme Animations
class MusicVisualization {
    constructor() {
        this.init();
    }

    init() {
        this.createAudioWaves();
     // Enhanced header scroll effects
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY;
    
    // Update scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrolled / docHeight) * 100;
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
    
    if (scrolled > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(0, 245, 255, 0.3)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.9)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(0, 245, 255, 0.2)';
    }
});loatingNotes();
        this.initTypewriter();
        this.initParallaxEffect();
        this.initGlitchEffect();
        this.initMouseTrail();
    }

    // Create animated audio wave visualization
    createAudioWaves() {
        const waveContainer = document.createElement('div');
        waveContainer.className = 'audio-waves';
        waveContainer.innerHTML = `
            <div class="wave wave1"></div>
            <div class="wave wave2"></div>
            <div class="wave wave3"></div>
            <div class="wave wave4"></div>
            <div class="wave wave5"></div>
        `;
        
        // Add to hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.appendChild(waveContainer);
        }
    }

    // Create floating musical notes
    createFloatingNotes() {
        const notes = ['♪', '♫', '♬', '♭', '♯', '𝄞'];
        const container = document.body;

        setInterval(() => {
            const note = document.createElement('div');
            note.className = 'floating-note';
            note.textContent = notes[Math.floor(Math.random() * notes.length)];
            note.style.left = Math.random() * 100 + 'vw';
            note.style.animationDuration = (Math.random() * 3 + 2) + 's';
            note.style.opacity = Math.random() * 0.7 + 0.3;
            note.style.fontSize = (Math.random() * 20 + 15) + 'px';
            
            container.appendChild(note);

            setTimeout(() => {
                if (note.parentNode) {
                    note.parentNode.removeChild(note);
                }
            }, 5000);
        }, 3000);
    }

    // Typewriter effect for hero text
    initTypewriter() {
        const text = document.querySelector('.hero-text h1');
        if (text) {
            const originalText = text.textContent;
            text.textContent = '';
            
            let i = 0;
            const typeEffect = () => {
                if (i < originalText.length) {
                    text.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeEffect, 100);
                } else {
                    // Add cursor blink effect
                    text.innerHTML += '<span class="cursor">|</span>';
                }
            };
            
            setTimeout(typeEffect, 1000);
        }
    }

    // Enhanced parallax scrolling
    initParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });

            // Update hero elements with parallax
            const heroImage = document.querySelector('.hero-image img');
            const particles = document.querySelectorAll('.particle');
            
            if (heroImage) {
                heroImage.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0002})`;
            }

            particles.forEach((particle, index) => {
                const speed = 0.2 + (index * 0.1);
                particle.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    // Glitch effect for text
    initGlitchEffect() {
        const glitchElements = document.querySelectorAll('.glitch-text');
        
        glitchElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.classList.add('glitch-active');
                setTimeout(() => {
                    element.classList.remove('glitch-active');
                }, 1000);
            });
        });
    }

    // Mouse trail effect
    initMouseTrail() {
        const trail = [];
        const trailLength = 10;

        document.addEventListener('mousemove', (e) => {
            const particle = document.createElement('div');
            particle.className = 'mouse-trail';
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            
            document.body.appendChild(particle);
            trail.push(particle);

            if (trail.length > trailLength) {
                const oldParticle = trail.shift();
                if (oldParticle.parentNode) {
                    oldParticle.parentNode.removeChild(oldParticle);
                }
            }

            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1000);
        });
    }
}

// Enhanced smooth scrolling with easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Advanced header scroll effects
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY;
    
    if (scrolled > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(0, 245, 255, 0.3)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.9)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(0, 245, 255, 0.2)';
    }
});

// Enhanced statistics animation with sound wave effect
function animateStats() {
    const stats = document.querySelectorAll('.stat h3');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const isEuro = finalValue.includes('€');
                const numericValue = parseFloat(finalValue.replace(/[€,.]/g, ''));
                
                let currentValue = 0;
                const increment = numericValue / 60;
                const duration = 2000;
                const startTime = Date.now();
                
                const updateNumber = () => {
                    const elapsed = Date.now() - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    currentValue = numericValue * easeOut;
                    
                    if (progress < 1) {
                        if (isEuro) {
                            target.textContent = `€ ${Math.floor(currentValue).toLocaleString()}`;
                        } else {
                            target.textContent = Math.floor(currentValue).toLocaleString();
                        }
                        requestAnimationFrame(updateNumber);
                    } else {
                        target.textContent = finalValue;
                        // Add completed animation class
                        target.classList.add('stat-completed');
                    }
                };
                
                updateNumber();
                observer.unobserve(target);
            }
        });
    });
    
    stats.forEach(stat => observer.observe(stat));
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year dynamically
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
    
    // Initialize music visualization
    new MusicVisualization();
    
    // Animate statistics
    animateStats();
    
    // Enhanced section animations
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('section-visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        sectionObserver.observe(section);
    });

    // Initialize 3D tilt effect for cards
    initTiltEffect();
    
    // Initialize loading screen
    initLoadingScreen();
    
    // Initialize newsletter form
    initNewsletterForm();
    
    // Initialize release cards hover effects
    initReleaseCards();
});

// 3D tilt effect for feature cards
function initTiltEffect() {
    const cards = document.querySelectorAll('.feature, .testimonial, .step');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// Loading screen with music theme
function initLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="equalizer">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </div>
            <h2>Loading Music Experience...</h2>
        </div>
    `;
    
    document.body.appendChild(loadingScreen);
    
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            if (loadingScreen.parentNode) {
                loadingScreen.parentNode.removeChild(loadingScreen);
            }
        }, 500);
    }, 2000);
}

// Enhanced button interactions
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    button.addEventListener('click', function(e) {
        // Create ripple effect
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
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    });
});

// Newsletter form functionality
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = newsletterInput.value.trim();
            
            if (!email) {
                showNotification('Masukkan email Anda', 'error');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Email tidak valid', 'error');
                return;
            }
            
            // Simulate subscription
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i>';
                newsletterInput.value = '';
                showNotification('Berhasil berlangganan newsletter!', 'success');
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-paper-plane"></i>';
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
}

// Release cards hover effects
function initReleaseCards() {
    const releaseCards = document.querySelectorAll('.release-card');
    
    releaseCards.forEach(card => {
        card.addEventListener('click', function() {
            const playOverlay = this.querySelector('.play-overlay');
            if (playOverlay) {
                playOverlay.style.transform = 'translate(-50%, -50%) scale(1.2)';
                playOverlay.style.opacity = '1';
                
                setTimeout(() => {
                    playOverlay.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 200);
                
                // Simulate play action
                showNotification('Memainkan musik...', 'info');
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Pricing card interactions
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.03)';
    });
    
    card.addEventListener('mouseleave', function() {
        if (this.classList.contains('featured')) {
            this.style.transform = 'scale(1.05)';
        } else {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Article cards interactions
document.querySelectorAll('.article-card').forEach(card => {
    const link = card.querySelector('.article-link');
    if (link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Artikel akan segera tersedia!', 'info');
        });
    }
});

// Platform logos hover effects
document.querySelectorAll('.platform-logo').forEach(logo => {
    logo.addEventListener('mouseenter', function() {
        const icon = this.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
        }
    });
    
    logo.addEventListener('mouseleave', function() {
        const icon = this.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Contact form handling (placeholder for future enhancement)
function handleSubmit(event) {
    event.preventDefault();
    alert('Terima kasih! Kami akan segera menghubungi Anda.');
}

// Testimonial carousel (simple version)
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial');
    let currentIndex = 0;
    
    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
        testimonials.forEach((testimonial, index) => {
            if (index === currentIndex) {
                testimonial.style.transform = 'scale(1.05)';
                testimonial.style.zIndex = '10';
            } else {
                testimonial.style.transform = 'scale(1)';
                testimonial.style.zIndex = '1';
            }
        });
        
        currentIndex = (currentIndex + 1) % testimonials.length;
    }, 5000);
}

// Initialize testimonial carousel
document.addEventListener('DOMContentLoaded', initTestimonialCarousel);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Form validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add loading states for buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('loading')) {
            e.preventDefault();
            return;
        }
        
        // Add loading state for demonstration
        this.classList.add('loading');
        const originalText = this.textContent;
        this.textContent = 'Loading...';
        
        setTimeout(() => {
            this.classList.remove('loading');
            this.textContent = originalText;
        }, 2000);
    });
});

// Add CSS class for loading state
const style = document.createElement('style');
style.textContent = `
    .btn.loading {
        opacity: 0.7;
        cursor: not-allowed;
        pointer-events: none;
    }
    
    .btn.loading::after {
        content: '';
        width: 16px;
        height: 16px;
        margin-left: 8px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        display: inline-block;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
