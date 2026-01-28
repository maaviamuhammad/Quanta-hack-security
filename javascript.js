// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Quanta Security Platform Initializing...');
    
    // Initialize all components
    initPreloader();
    initNavigation();
    initHeroSection();
    initTimelineAnimation();
    initPricingToggle();
    initMembershipCard();
    initModals();
    initScrollToTop();
    initToastNotifications();
    initSecurityScanner();
    initFormSubmissions();
    initAnimations();
    initMobileMenu();
    
    console.log('✅ Quanta Platform Ready');
});

// 1. Preloader
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    // Show preloader for at least 1.5 seconds
    setTimeout(() => {
        preloader.classList.add('loaded');
        
        // Remove preloader from DOM after animation
        setTimeout(() => {
            preloader.style.display = 'none';
            
            // Show scanner line after preloader
            document.querySelector('.scanner-line').style.display = 'block';
        }, 500);
    }, 1500);
}

// 2. Navigation
function initNavigation() {
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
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
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Dashboard button click
    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Dashboard access requires authentication. Please start a trial first.');
        });
    }
}

// 3. Hero Section Animations
function initHeroSection() {
    // Animate stats counting
    const statValues = document.querySelectorAll('.stat-value');
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const step = duration / 100;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format numbers
            let displayValue;
            if (target >= 10000) {
                displayValue = Math.floor(current / 1000) + 'K+';
            } else if (target < 1) {
                displayValue = current.toFixed(1);
            } else {
                displayValue = Math.floor(current);
            }
            
            element.textContent = displayValue;
        }, step);
    }
    
    // Start counting when hero section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statValues.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    animateCounter(stat, target);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) observer.observe(heroSection);
    
    // CTA buttons
    const startTrialBtn = document.getElementById('startTrial');
    const viewDemoBtn = document.getElementById('viewDemo');
    
    if (startTrialBtn) {
        startTrialBtn.addEventListener('click', () => {
            openModal('trialModal');
        });
    }
    
    if (viewDemoBtn) {
        viewDemoBtn.addEventListener('click', () => {
            openModal('demoModal');
            showToast('Loading interactive demo...');
        });
    }
}

// 4. Timeline Animation
function initTimelineAnimation() {
    const timelineSteps = document.querySelectorAll('.timeline-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay between each step animation
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
    
    timelineSteps.forEach(step => {
        observer.observe(step);
    });
}

// 5. Pricing Toggle
function initPricingToggle() {
    const annualToggle = document.getElementById('annualToggle');
    const monthlyPrices = document.querySelectorAll('.price.monthly');
    const annualPrices = document.querySelectorAll('.price.annual');
    
    if (annualToggle) {
        annualToggle.addEventListener('change', function() {
            if (this.checked) {
                // Switch to annual
                monthlyPrices.forEach(price => price.style.display = 'none');
                annualPrices.forEach(price => price.style.display = 'inline');
                showToast('Annual billing selected - 20% discount applied!');
            } else {
                // Switch to monthly
                monthlyPrices.forEach(price => price.style.display = 'inline');
                annualPrices.forEach(price => price.style.display = 'none');
            }
        });
    }
    
    // Plan selection buttons
    const planButtons = document.querySelectorAll('.plan-btn');
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            openModal('trialModal');
            
            // Set selected plan in form
            setTimeout(() => {
                const planSelect = document.getElementById('plan');
                if (planSelect) {
                    planSelect.value = plan;
                }
            }, 100);
        });
    });
}

// 6. Membership Card
function initMembershipCard() {
    const membershipCard = document.getElementById('membershipCard');
    const flipCardBtn = document.getElementById('flipCard');
    const viewDetailsBtn = document.getElementById('viewDetails');
    const buyMembershipBtn = document.getElementById('buyMembership');
    
    if (flipCardBtn) {
        flipCardBtn.addEventListener('click', () => {
            membershipCard.classList.toggle('flipped');
        });
    }
    
    if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', () => {
            showToast('Membership card details loaded');
            // In a real app, this would show detailed info
        });
    }
    
    if (buyMembershipBtn) {
        buyMembershipBtn.addEventListener('click', () => {
            openModal('trialModal');
            showToast('Adding membership card to your plan...');
        });
    }
    
    // 3D card hover effect
    if (membershipCard) {
        membershipCard.addEventListener('mousemove', (e) => {
            const card = membershipCard;
            const cardRect = card.getBoundingClientRect();
            const x = e.clientX - cardRect.left;
            const y = e.clientY - cardRect.top;
            
            const centerX = cardRect.width / 2;
            const centerY = cardRect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        membershipCard.addEventListener('mouseleave', () => {
            membershipCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    }
}

// 7. Modals
function initModals() {
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    const closeButtons = document.querySelectorAll('.modal-close, .modal-overlay');
    const finalTrialBtn = document.getElementById('finalTrial');
    const contactSalesBtn = document.getElementById('contactSales');
    
    // Open modal function
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    
    // Close modal function
    window.closeModal = function() {
        modalOverlays.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    };
    
    // Close modal on button click
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Final CTA buttons
    if (finalTrialBtn) {
        finalTrialBtn.addEventListener('click', () => {
            openModal('trialModal');
        });
    }
    
    if (contactSalesBtn) {
        contactSalesBtn.addEventListener('click', () => {
            showToast('Connecting you with our sales team...');
            setTimeout(() => {
                window.location.href = 'mailto:sales@quanta.security';
            }, 1000);
        });
    }
}

// 8. Scroll to Top
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    function toggleScrollButton() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleScrollButton);
    
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// 9. Toast Notifications
function initToastNotifications() {
    window.showToast = function(message, type = 'success') {
        const toast = document.getElementById('successToast');
        const toastContent = toast.querySelector('.toast-content p');
        
        // Update toast content
        toastContent.textContent = message;
        
        // Set type-specific styling
        const toastIcon = toast.querySelector('.toast-icon i');
        const toastIconDiv = toast.querySelector('.toast-icon');
        
        if (type === 'success') {
            toastIcon.className = 'fas fa-check-circle';
            toastIconDiv.style.background = 'var(--accent-success)';
        } else if (type === 'error') {
            toastIcon.className = 'fas fa-exclamation-circle';
            toastIconDiv.style.background = 'var(--accent-danger)';
        } else if (type === 'info') {
            toastIcon.className = 'fas fa-info-circle';
            toastIconDiv.style.background = 'var(--accent-info)';
        }
        
        // Show toast
        toast.classList.add('active');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            toast.classList.remove('active');
        }, 5000);
    };
    
    // Close toast on button click
    const toastCloseBtn = document.querySelector('.toast-close');
    if (toastCloseBtn) {
        toastCloseBtn.addEventListener('click', () => {
            document.getElementById('successToast').classList.remove('active');
        });
    }
}

// 10. Security Scanner
function initSecurityScanner() {
    const scannerLine = document.querySelector('.scanner-line');
    
    if (scannerLine) {
        // Randomize scan intervals
        function randomScan() {
            const randomDelay = Math.random() * 5000 + 3000; // 3-8 seconds
            setTimeout(() => {
                scannerLine.style.animation = 'none';
                setTimeout(() => {
                    scannerLine.style.animation = 'scan 3s linear';
                    randomScan();
                }, 50);
            }, randomDelay);
        }
        
        // Start random scans
        randomScan();
    }
}

// 11. Form Submissions
function initFormSubmissions() {
    const trialForm = document.getElementById('trialForm');
    
    if (trialForm) {
        trialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: this.querySelector('#name').value,
                email: this.querySelector('#email').value,
                plan: this.querySelector('#plan').value,
                accounts: this.querySelector('#accounts').value
            };
            
            // Show loading state
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Success simulation
                closeModal();
                showToast(`Welcome to Quanta ${formData.name}! Your ${formData.plan} trial has been activated. Check your email for next steps.`);
                
                // Reset form
                trialForm.reset();
                document.getElementById('accountCount').textContent = '3';
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // In a real app, send data to your backend
                console.log('Form submitted:', formData);
            }, 1500);
        });
    }
    
    // Account slider
    const accountSlider = document.getElementById('accounts');
    const accountCount = document.getElementById('accountCount');
    
    if (accountSlider && accountCount) {
        accountSlider.addEventListener('input', function() {
            accountCount.textContent = this.value;
        });
    }
}

// 12. Animations
function initAnimations() {
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.security-card, .pricing-card, .feature');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    };
    
    // Run after a short delay
    setTimeout(animateOnScroll, 1000);
}

// 13. Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close mobile menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close mobile menu when clicking outside
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// 14. Performance Monitoring
function initPerformanceMonitoring() {
    // Log performance metrics
    window.addEventListener('load', () => {
        const timing = performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        // Send to analytics in production
        if (loadTime > 3000) {
            console.warn('⚠️ Page load time is high. Consider optimizing assets.');
        }
    });
    
    // Monitor memory usage
    if ('memory' in performance) {
        setInterval(() => {
            const memory = performance.memory;
            const usedJSHeapSize = Math.round(memory.usedJSHeapSize / 1048576);
            const totalJSHeapSize = Math.round(memory.totalJSHeapSize / 1048576);
            
            if (usedJSHeapSize > 100) {
                console.log(`Memory usage: ${usedJSHeapSize}MB / ${totalJSHeapSize}MB`);
            }
        }, 30000);
    }
}

// Initialize performance monitoring
initPerformanceMonitoring();

// 15. Security Features Simulation
function initSecurityFeatures() {
    // Simulate live threat monitoring
    setInterval(() => {
        const threatCount = document.querySelector('.dashboard-card.threat .card-value');
        if (threatCount) {
            const current = parseInt(threatCount.textContent.replace(',', ''));
            const newCount = current + Math.floor(Math.random() * 3);
            threatCount.textContent = newCount.toLocaleString();
        }
    }, 10000);
    
    // Update live activity monitor
    const activityLines = document.querySelectorAll('.activity-line');
    setInterval(() => {
        activityLines.forEach(line => {
            const randomHeight = Math.floor(Math.random() * 30) + 10;
            line.style.height = `${randomHeight}px`;
        });
    }, 500);
}

// Initialize security features
initSecurityFeatures();

// 16. Accessibility Improvements
function initAccessibility() {
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Tab key navigation focus styling
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    // Remove focus styling on mouse click
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Focus trap for modals
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    });
}

// Initialize accessibility
initAccessibility();

// 17. Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    // Send to error tracking service in production
    // Example: Sentry.captureException(e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
});

// 18. Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful');
        }).catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

// 19. Theme Detection
function detectTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (!prefersDark.matches) {
        console.log('Light theme detected, but Quanta uses dark theme exclusively for security visualization.');
    }
    
    // Listen for theme changes
    prefersDark.addEventListener('change', (e) => {
        if (!e.matches) {
            showToast('Light theme detected. For optimal security visualization, we recommend dark mode.', 'info');
        }
    });
}

// Initialize theme detection
detectTheme();

// 20. Real-time Updates
function initRealTimeUpdates() {
    // Update copyright year
    const yearElement = document.querySelector('.copyright p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // Simulate real-time user count
    setInterval(() => {
        const userCountElement = document.querySelector('.hero-stats .stat-value[data-count="10000"]');
        if (userCountElement) {
            const current = parseInt(userCountElement.textContent.replace('K+', '')) * 1000;
            const increment = Math.floor(Math.random() * 10);
            const newCount = current + increment;
            userCountElement.textContent = Math.floor(newCount / 1000) + 'K+';
        }
    }, 30000);
}

// Initialize real-time updates
initRealTimeUpdates();

// Export functions for debugging
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showToast,
        openModal,
        closeModal
    };
}