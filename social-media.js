// Enhanced Social Media Page Animations and Interactions
class SocialMediaPage {
    constructor() {
        this.socialLinks = {
            facebook: 'https://facebook.com/waynsierraleone',
            twitter: 'https://twitter.com/waynsierraleone',
            instagram: 'https://instagram.com/waynsierraleone'
        };
        
        this.init();
    }
    
    init() {
        this.initializeScrollAnimations();
        this.initializeContainerAnimations();
        this.initializeIconAnimations();
        this.addHoverEffects();
        this.addSocialLinks();
    }

    initializeScrollAnimations() {
        // Intersection Observer for scroll-triggered animations
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add visible class to trigger animations
                    entry.target.classList.add('visible');
                    
                    // Animate child elements for sections
                    if (entry.target.classList.contains('section')) {
                        this.animateSectionChildren(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe all sections
        const sections = document.querySelectorAll('.section, .section-header');
        sections.forEach(el => {
            el.classList.add('scroll-animated');
            observer.observe(el);
        });
    }

    animateSectionChildren(section) {
        // Stagger animations for child elements
        const cards = section.querySelectorAll('.platform-card, .info-card, .feed-card');
        cards.forEach((card, index) => {
            if (!card.classList.contains('animated')) {
                card.classList.add('animated');
                card.style.animationPlayState = 'running';
            }
        });
    }

    initializeContainerAnimations() {
        // Enhance platform cards with additional animations
        const platformCards = document.querySelectorAll('.platform-card');
        
        platformCards.forEach((card, index) => {
            // Add data attribute for animation sequence
            card.dataset.sequence = index;
            
            // Add pulse effect on hover
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.platform-icon');
                if (icon) {
                    icon.style.animation = 'none';
                    setTimeout(() => {
                        icon.style.animation = 'float 3s ease-in-out infinite';
                    }, 10);
                }
            });

            // Add bounce effect when cards enter viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !card.classList.contains('entered')) {
                        card.classList.add('entered');
                        this.triggerCardAnimation(card);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(card);
        });

        // Enhance info cards
        const infoCards = document.querySelectorAll('.info-card');
        infoCards.forEach((card, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !card.classList.contains('entered')) {
                        card.classList.add('entered');
                        card.style.animation = `fadeInUp 0.7s ease-out both`;
                        card.style.animationDelay = `${index * 0.2}s`;
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(card);
        });

        // Enhance feed cards
        const feedCards = document.querySelectorAll('.feed-card');
        feedCards.forEach((card, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !card.classList.contains('entered')) {
                        card.classList.add('entered');
                        card.style.animation = `slideInLeft 0.6s ease-out both`;
                        card.style.animationDelay = `${index * 0.15}s`;
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(card);
        });
    }

    triggerCardAnimation(card) {
        const sequence = parseInt(card.dataset.sequence) || 0;
        
        // Remove and re-apply animation to trigger it
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInScale 0.6s ease-out both`;
            card.style.animationDelay = `${sequence * 0.2}s`;
        }, 10);
    }

    initializeIconAnimations() {
        // Animate platform icons with rotation on hover
        const icons = document.querySelectorAll('.platform-icon');
        
        icons.forEach((icon) => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.15) rotate(10deg)';
                icon.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            });

            // Continuous floating animation
            icon.style.animation = 'float 3s ease-in-out infinite';
        });
    }

    addHoverEffects() {
        // Platform card hover effects with ripple
        const platformCards = document.querySelectorAll('.platform-card');
        
        platformCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.boxShadow = '0 20px 50px rgba(0,0,0,0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)';
            });
        });

        // Feed card hover effects
        const feedCards = document.querySelectorAll('.feed-card');
        feedCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateX(8px)';
                card.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateX(0)';
                card.style.boxShadow = '0 8px 20px rgba(0,0,0,0.05)';
            });
        });

        // Info card hover effects
        const infoCards = document.querySelectorAll('.info-card');
        infoCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px)';
                card.style.boxShadow = '0 12px 35px rgba(0,0,0,0.1)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '0 8px 24px rgba(0,0,0,0.04)';
            });
        });
    }

    addSocialLinks() {
        // Add functionality to social links
        const socialLinks = document.querySelectorAll('.platform-link');
        
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Add ripple animation
                this.createRipple(link, e);
            });

            link.addEventListener('mouseenter', () => {
                link.style.transform = 'scale(1.02)';
                link.style.transition = 'all 0.2s ease-out';
            });

            link.addEventListener('mouseleave', () => {
                link.style.transform = 'scale(1)';
            });
        });
    }

    createRipple(element, event) {
        const rect = element.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        // Create ripple effect style if not exists
        if (!document.querySelector('style[data-ripple]')) {
            const style = document.createElement('style');
            style.setAttribute('data-ripple', 'true');
            style.textContent = `
                .platform-link {
                    position: relative;
                    overflow: hidden;
                }
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    transform: scale(0);
                    animation: rippleAnimation 0.6s ease-out;
                    pointer-events: none;
                }
                @keyframes rippleAnimation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        element.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }
}

// Add keyframes to document if not already present
const addAnimationStyles = () => {
    if (document.querySelector('style[data-animations]')) return;
    
    const style = document.createElement('style');
    style.setAttribute('data-animations', 'true');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }

        .animated {
            animation-play-state: running !important;
        }
    `;
    document.head.appendChild(style);
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
    new SocialMediaPage();
});