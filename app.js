// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize smooth scrolling for navigation
    initializeSmoothScroll();
    
    // Initialize skill bar animations
    initializeSkillBars();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize active navigation highlighting
    initializeActiveNavigation();
    
    // Add hover effects to cards
    initializeCardEffects();
}

// Smooth scrolling for navigation links
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 80; // Account for sticky nav
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(this);
            }
        });
    });
}

// Update active navigation link
function updateActiveNavLink(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Initialize active navigation highlighting on scroll
function initializeActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateNavOnScroll() {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateNavOnScroll);
}

// Toggle details functionality for work experience
function toggleDetails(button) {
    const details = button.nextElementSibling;
    const isExpanded = details.classList.contains('expanded');
    
    if (isExpanded) {
        details.classList.remove('expanded');
        button.textContent = 'View Details';
        button.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    } else {
        details.classList.add('expanded');
        button.textContent = 'Hide Details';
        button.style.background = 'linear-gradient(135deg, #ff6b6b, #ffd93d)';
    }
    
    // Add a slight delay to ensure smooth animation
    setTimeout(() => {
        if (!isExpanded) {
            details.style.paddingTop = '16px';
        } else {
            details.style.paddingTop = '0';
        }
    }, 50);
}

// Make toggleDetails function globally available
window.toggleDetails = toggleDetails;

// Initialize skill bar animations
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.querySelector('#skills');
    
    const animateSkillBars = () => {
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.setProperty('--target-width', width + '%');
                bar.classList.add('animated');
            }, index * 200); // Staggered animation
        });
    };
    
    // Use Intersection Observer to trigger animations when skills section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// Initialize scroll animations for sections
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .education-item, .curriculum-card, .achievement-item, .additional-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize card hover effects
function initializeCardEffects() {
    // Add enhanced hover effects to curriculum cards
    const curriculumCards = document.querySelectorAll('.curriculum-card');
    
    curriculumCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            
            // Add a subtle glow effect
            const cardType = this.classList.contains('ib-card') ? 'ib' : 
                           this.classList.contains('igcse-card') ? 'igcse' : 'cbse';
            
            switch(cardType) {
                case 'ib':
                    this.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.3)';
                    break;
                case 'igcse':
                    this.style.boxShadow = '0 25px 50px rgba(255, 107, 107, 0.3)';
                    break;
                case 'cbse':
                    this.style.boxShadow = '0 25px 50px rgba(78, 205, 196, 0.3)';
                    break;
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
    
    // Add subtle animation to achievement items
    const achievementItems = document.querySelectorAll('.achievement-item');
    
    achievementItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            
            // Animate the icon
            const icon = this.querySelector('.achievement-icon');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.1)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
            
            const icon = this.querySelector('.achievement-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
    
    // Add floating animation to header highlight
    const headerHighlight = document.querySelector('.header-highlight');
    if (headerHighlight) {
        headerHighlight.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 1s infinite, float 3s ease-in-out infinite';
        });
        
        headerHighlight.addEventListener('mouseleave', function() {
            this.style.animation = 'pulse 2s infinite';
        });
    }
}

// Add floating keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) scale(1); }
        50% { transform: translateY(-10px) scale(1.05); }
    }
    
    .nav-link.active {
        background: rgba(255,255,255,0.3);
        transform: translateY(-2px);
    }
    
    .timeline-item,
    .education-item,
    .curriculum-card,
    .achievement-item,
    .additional-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .timeline-item.animate-in,
    .education-item.animate-in,
    .curriculum-card.animate-in,
    .achievement-item.animate-in,
    .additional-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Add parallax effect to header
function initializeParallaxEffect() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (header) {
            header.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Initialize parallax effect
initializeParallaxEffect();

// Add a subtle typing effect to the header subtitle
function initializeTypingEffect() {
    const subtitle = document.querySelector('.header-subtitle');
    if (!subtitle) return;
    
    const text = subtitle.textContent;
    subtitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
}

// Initialize typing effect
setTimeout(initializeTypingEffect, 500);

// Add click-to-copy functionality for contact information
function initializeContactCopy() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        const emailItem = item.textContent.includes('@');
        const phoneItem = item.textContent.includes('+91');
        
        if (emailItem || phoneItem) {
            item.style.cursor = 'pointer';
            item.title = 'Click to copy';
            
            item.addEventListener('click', function() {
                const text = emailItem ? 
                    this.textContent.trim().replace('📧', '').trim() :
                    this.textContent.trim().replace('📱', '').trim();
                
                navigator.clipboard.writeText(text).then(() => {
                    // Show a brief success message
                    const originalBg = this.style.background;
                    this.style.background = 'rgba(78, 205, 196, 0.3)';
                    this.style.transform = 'scale(1.05)';
                    
                    setTimeout(() => {
                        this.style.background = originalBg;
                        this.style.transform = '';
                    }, 300);
                }).catch(() => {
                    // Fallback for older browsers
                    console.log('Copy not supported');
                });
            });
        }
    });
}

// Initialize contact copy functionality
initializeContactCopy();

// Add intersection observer for staggered timeline animations
function initializeTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 200); // Staggered animation
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Initialize timeline animations
initializeTimelineAnimations();

// Add a subtle shake animation to the currency highlight
function initializeCurrencyAnimation() {
    const currencyHighlight = document.querySelector('.header-highlight');
    if (currencyHighlight) {
        setInterval(() => {
            currencyHighlight.style.animation = 'pulse 2s infinite, shake 0.5s ease-in-out';
            setTimeout(() => {
                currencyHighlight.style.animation = 'pulse 2s infinite';
            }, 500);
        }, 5000); // Every 5 seconds
    }
}

// Add shake keyframe
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) scale(1); }
        25% { transform: translateX(-2px) scale(1.02); }
        75% { transform: translateX(2px) scale(1.02); }
    }
`;
document.head.appendChild(shakeStyle);

// Initialize currency animation
initializeCurrencyAnimation();

// Add smooth reveal animation for strength items
function initializeStrengthAnimations() {
    const strengthItems = document.querySelectorAll('.strength-item');
    const strengthsSection = document.querySelector('.core-strengths');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                strengthItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    // Initially hide strength items
    strengthItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.4s ease';
    });
    
    if (strengthsSection) {
        observer.observe(strengthsSection);
    }
}

// Initialize strength animations
initializeStrengthAnimations();