// ===== AgriSmart Platform JavaScript =====

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initCounters();
    initDemoTabs();
    initFormHandlers();
    initAnimations();
    initMobileMenu();
});

// ===== Navigation Functions =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            this.classList.toggle('active');
        });

        // Close menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// ===== Scroll Functions =====
function initScrollEffects() {
    // Active nav link highlighting
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.feature-card, .impact-card, .story-card, .tech-category, .mini-feature'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll to section function
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ===== Counter Animation =====
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60 FPS
    let current = 0;

    const updateCounter = () => {
        if (current < target) {
            current += step;
            if (current > target) current = target;
            counter.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// ===== Demo Tabs =====
function initDemoTabs() {
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoPanels = document.querySelectorAll('.demo-panel');
    
    demoTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            demoTabs.forEach(t => t.classList.remove('active'));
            demoPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Initialize marketplace tabs
    initMarketplaceTabs();
}

function initMarketplaceTabs() {
    const marketTabs = document.querySelectorAll('.market-tab');
    
    marketTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            marketTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Here you could add logic to switch between buy/sell views
            // For now, we'll just update the active state
        });
    });
}

// ===== Form Handlers =====
function initFormHandlers() {
    // Demo form handler
    const demoForm = document.querySelector('.contact-form form');
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleDemoFormSubmission(this);
        });
    }

    // Crop recommendation demo
    const cropRecommendationBtn = document.querySelector('#crop-recommendation .btn-primary');
    if (cropRecommendationBtn) {
        cropRecommendationBtn.addEventListener('click', function() {
            generateCropRecommendations();
        });
    }

    // Disease detection demo
    const uploadBtn = document.querySelector('.upload-area .btn-secondary');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', function() {
            simulateDiseaseDetection();
        });
    }

    // Feature buttons
    const featureButtons = document.querySelectorAll('.feature-btn');
    featureButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Scroll to demo section and activate appropriate tab
            const featureType = this.closest('.feature-card').querySelector('h3').textContent;
            scrollToSection('demo');
            
            setTimeout(() => {
                if (featureType.includes('Crop')) {
                    activateDemoTab('crop-recommendation');
                } else if (featureType.includes('Disease')) {
                    activateDemoTab('disease-detection');
                } else if (featureType.includes('Marketplace')) {
                    activateDemoTab('marketplace');
                }
            }, 500);
        });
    });
}

function handleDemoFormSubmission(form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scheduling Demo...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        showNotification('Demo scheduled successfully! We will contact you within 24 hours.', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}
async function generateCropRecommendations() {
    const button = document.querySelector('#crop-recommendation .btn-primary');
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    button.disabled = true;

    // Get inputs
    let soil = document.querySelector('#soil').value;
    let farm_size = document.querySelector('#farm_size').value;
    let budget = document.querySelector('#budget').value;

    // Call Flask backend
    let res = await fetch("http://127.0.0.1:5000/recommend-crops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ soil, farm_size, budget })
    });

    let data = await res.json();

    updateCropRecommendations(data.recommendations.map(crop => ({
        icon: 'seedling',
        name: crop.name,
        roi: crop.roi,
        risk: crop.risk
    })));

    button.innerHTML = 'Get AI Recommendations';
    button.disabled = false;
}

function updateCropRecommendations(recommendations) {
    const container = document.querySelector('.crop-recommendations');
    if (!container) return;

    container.innerHTML = recommendations.map(crop => `
        <div class="crop-rec">
            <i class="fas fa-${crop.icon}"></i>
            <div>
                <strong>${crop.name}</strong>
                <p>Expected ROI: ${crop.roi} | Risk: ${crop.risk}</p>
            </div>
        </div>
    `).join('');

    // Add animation to new recommendations
    const cropRecs = container.querySelectorAll('.crop-rec');
    cropRecs.forEach((rec, index) => {
        rec.style.opacity = '0';
        rec.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            rec.style.transition = 'all 0.3s ease';
            rec.style.opacity = '1';
            rec.style.transform = 'translateX(0)';
        }, index * 100);
    });
}
async function simulateDiseaseDetection() {
    const button = document.querySelector('.upload-area .btn-secondary');
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing Image...';
    button.disabled = true;

    // Select a test file (later: pick from file input)
    let fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';

    fileInput.onchange = async () => {
        let formData = new FormData();
        formData.append("image", fileInput.files[0]);

        let res = await fetch("http://127.0.0.1:5000/detect-disease", {
            method: "POST",
            body: formData
        });

        let data = await res.json();
        updateDiseaseDetection(data);

        button.innerHTML = 'Upload Image';
        button.disabled = false;

        showNotification(`Disease detected: ${data.name} (${data.confidence} confidence)`, 'warning');
    };

    fileInput.click(); // open file picker
}
// load of market place 
async function loadMarketplace() {
    const res = await fetch("http://127.0.0.1:5000/marketplace");
    const items = await res.json();

    const container = document.querySelector('.market-listings');
    container.innerHTML = items.map(item => `
        <div class="market-item">
            <div class="item-image"><i class="fas fa-seedling"></i></div>
            <div class="item-info">
                <h6>${item.name}</h6>
                <p>${item.price} | ${item.quantity}</p>
                <span class="seller">by ${item.seller}</span>
            </div>
            <button class="btn-small">Contact Seller</button>
        </div>
    `).join('');
}

// Run when page loads
document.addEventListener('DOMContentLoaded', loadMarketplace);
 
function updateDiseaseDetection(disease) {
    const container = document.querySelector('.detection-item .detection-info');
    if (!container) return;

    container.innerHTML = `
        <h5>Disease Identified: ${disease.name}</h5>
        <div class="confidence">Confidence: ${disease.confidence}</div>
        <div class="treatment">
            <strong>Recommended Treatment:</strong>
            <p>${disease.treatment}</p>
        </div>
    `;
}

function activateDemoTab(tabId) {
    const targetTab = document.querySelector(`[data-tab="${tabId}"]`);
    const targetPanel = document.getElementById(tabId);
    
    if (targetTab && targetPanel) {
        // Remove active from all tabs and panels
        document.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.demo-panel').forEach(p => p.classList.remove('active'));
        
        // Activate target
        targetTab.classList.add('active');
        targetPanel.classList.add('active');
    }
}

// ===== Animation Functions =====
function initAnimations() {
    // Add CSS classes for animations
    const animationCSS = `
        <style>
        .animate-in {
            animation: slideInUp 0.6s ease-out forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .floating-card {
            animation: float 3s ease-in-out infinite;
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', animationCSS);
}

// ===== Utility Functions =====
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Add styles for notification
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = `
            <style id="notification-styles">
            .notification {
                position: fixed;
                top: 90px;
                right: 20px;
                z-index: 10000;
                max-width: 400px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                border-left: 4px solid var(--primary-color);
                animation: slideInRight 0.3s ease-out;
            }
            
            .notification-success {
                border-left-color: var(--success-color);
            }
            
            .notification-warning {
                border-left-color: var(--warning-color);
            }
            
            .notification-error {
                border-left-color: var(--danger-color);
            }
            
            .notification-content {
                padding: 16px;
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .notification-close {
                margin-left: auto;
                background: none;
                border: none;
                cursor: pointer;
                color: var(--gray-500);
                padding: 4px;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', notificationStyles);
    }

    // Add to page
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

// ===== Loading States =====
function showLoading(element, message = 'Loading...') {
    const originalContent = element.innerHTML;
    element.setAttribute('data-original-content', originalContent);
    element.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${message}`;
    element.disabled = true;
}

function hideLoading(element) {
    const originalContent = element.getAttribute('data-original-content');
    if (originalContent) {
        element.innerHTML = originalContent;
        element.removeAttribute('data-original-content');
    }
    element.disabled = false;
}

// ===== Form Validation =====
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        const value = field.value.trim();
        
        if (!value) {
            markFieldAsInvalid(field, 'This field is required');
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(value)) {
            markFieldAsInvalid(field, 'Please enter a valid email');
            isValid = false;
        } else if (field.type === 'tel' && !isValidPhone(value)) {
            markFieldAsInvalid(field, 'Please enter a valid phone number');
            isValid = false;
        } else {
            markFieldAsValid(field);
        }
    });

    return isValid;
}

function markFieldAsInvalid(field, message) {
    field.style.borderColor = 'var(--danger-color)';
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: var(--danger-color); font-size: var(--font-size-sm); margin-top: 4px;';
    errorDiv.textContent = message;
    field.parentElement.appendChild(errorDiv);
}

function markFieldAsValid(field) {
    field.style.borderColor = 'var(--success-color)';
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ===== Performance Optimization =====
// Lazy loading for images when implemented
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// ===== Accessibility Enhancements =====
function initAccessibility() {
    // Add keyboard navigation for custom elements
    const interactiveElements = document.querySelectorAll('.demo-tab, .market-tab, .feature-btn');
    
    interactiveElements.forEach(element => {
        if (!element.getAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }

        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add ARIA labels where needed
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
        navToggle.setAttribute('aria-expanded', 'false');
    }
}

// ===== Initialize Everything =====
// Re-run initialization for accessibility
document.addEventListener('DOMContentLoaded', function() {
    initAccessibility();
    initLazyLoading();
});

// ===== Global Functions for HTML onclick handlers =====
window.scrollToSection = scrollToSection;
window.showNotification = showNotification;