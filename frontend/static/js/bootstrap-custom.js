// AGCF Voyages - Custom JavaScript
// Professional animations and interactions

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initSmoothScroll();
    initAnimations();
    initFormValidation();
    initTooltips();
    
    console.log('🚂 AGCF Voyages - Website loaded successfully!');
});

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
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
}

// Intersection Observer for fade-in animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe cards and sections
    document.querySelectorAll('.card, .feature-card, .stat-card, .offer-card').forEach(el => {
        observer.observe(el);
    });
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

// Initialize Bootstrap tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Add active state to navbar on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Cart functionality (basic)
let cartItems = [];

function addToCart(trainId, price) {
    const item = {
        id: trainId,
        price: price,
        quantity: 1
    };
    
    cartItems.push(item);
    updateCartCount();
    showNotification('Réservation ajoutée au panier !', 'success');
}

function updateCartCount() {
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartItems.length;
        cartBadge.style.display = cartItems.length > 0 ? 'inline-block' : 'none';
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Search form handling
const searchForm = document.querySelector('#searchForm');
if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const departure = document.querySelector('#departure').value;
        const arrival = document.querySelector('#arrival').value;
        const date = document.querySelector('#date').value;
        
        if (departure && arrival && date) {
            showNotification('Recherche en cours...', 'info');
            // Simulate search delay
            setTimeout(() => {
                window.location.href = 'offres.html';
            }, 1000);
        } else {
            showNotification('Veuillez remplir tous les champs requis', 'warning');
        }
    });
}

// Real-time clock for delays page
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('fr-FR');
    const dateString = now.toLocaleDateString('fr-FR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    const clockElement = document.querySelector('#live-clock');
    if (clockElement) {
        clockElement.textContent = `${dateString} - ${timeString}`;
    }
}

// Update clock every second if on delays page
if (document.querySelector('#live-clock')) {
    setInterval(updateClock, 1000);
    updateClock(); // Initial call
}

// Toggle maintenance details
document.querySelectorAll('.maintenance-card').forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('expanded');
    });
});

// Filter functionality for offers page
const filterButton = document.querySelector('#filterButton');
if (filterButton) {
    filterButton.addEventListener('click', function() {
        showNotification('Filtres appliqués', 'success');
        // Here you would implement actual filtering logic
    });
}

// Price formatter
function formatPrice(price) {
    return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD'
    }).format(price);
}

// Date formatter
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Loading state utility
function setLoadingState(element, isLoading) {
    if (isLoading) {
        element.disabled = true;
        element.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Chargement...
        `;
    } else {
        element.disabled = false;
        // Restore original content
    }
}

// Debounce utility for search inputs
function debounce(func, wait) {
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

// Search input with debounce
const searchInputs = document.querySelectorAll('.search-input');
searchInputs.forEach(input => {
    input.addEventListener('input', debounce(function(e) {
        console.log('Searching for:', e.target.value);
        // Implement search logic here
    }, 500));
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Handle reservation modal (if exists)
const reservationButtons = document.querySelectorAll('[data-bs-toggle="modal"]');
reservationButtons.forEach(button => {
    button.addEventListener('click', function() {
        const trainId = this.getAttribute('data-train-id');
        const price = this.getAttribute('data-price');
        // Populate modal with train details
    });
});

// Export functions for use in other scripts
window.AGCFVoyages = {
    addToCart,
    showNotification,
    formatPrice,
    formatDate,
    setLoadingState
};

