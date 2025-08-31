// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Smooth Scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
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

    // Header Scroll Effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Set minimum date for pickup (tomorrow)
    const pickupDate = document.getElementById('pickup-date');
    if (pickupDate) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        pickupDate.min = tomorrow.toISOString().split('T')[0];
    }

    // Set minimum date for delivery (day after pickup)
    const deliveryDate = document.getElementById('deliveryDate');
    if (pickupDate && deliveryDate) {
        pickupDate.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const dayAfter = new Date(selectedDate);
            dayAfter.setDate(dayAfter.getDate() + 1);
            deliveryDate.min = dayAfter.toISOString().split('T')[0];
        });
    }
});

// Toggle Delivery Address Section
function toggleDeliveryAddress() {
    const checkbox = document.getElementById('sameAddress');
    const deliverySection = document.getElementById('deliveryAddressSection');
    
    if (checkbox && deliverySection) {
        if (checkbox.checked) {
            deliverySection.style.display = 'none';
        } else {
            deliverySection.style.display = 'block';
        }
    }
}

// Form Submissions
if (document.getElementById('bookingForm')) {
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate required fields
        if (!validateBookingForm(data)) {
            return;
        }
        
        // Simulate form submission
        console.log('Booking Data:', data);
        
        // Create booking details for modal
        const bookingDetails = `
            <strong>Service:</strong> ${data.serviceType}<br>
            <strong>Pickup Date:</strong> ${data.pickupDate}<br>
            <strong>Pickup Time:</strong> ${data.pickupTime}<br>
            <strong>Contact:</strong> ${data.phone}
        `;
        
        // Show success message
        showModal('Booking Confirmed! We\'ll contact you within 2 hours to confirm all details.', bookingDetails);
        
        // Reset form
        this.reset();
    });
}

if (document.getElementById('contactForm')) {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        console.log('Contact Data:', data);
        
        // Show success message
        showModal('Message Sent! We\'ll get back to you within 24 hours.');
        
        // Reset form
        this.reset();
    });
}

// Form Validation
function validateBookingForm(data) {
    const requiredFields = ['firstName', 'lastName', 'phone', 'email', 'serviceType', 'estimatedLoad', 'pickupDate', 'pickupTime', 'pickupAddress', 'paymentMethod'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            alert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`);
            return false;
        }
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    // Validate phone format (South African)
    const phoneRegex = /^(\+27|0)[0-9]{9}$/;
    if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
        alert('Please enter a valid South African phone number.');
        return false;
    }
    
    // Check terms agreement
    if (!document.getElementById('agreeTerms').checked) {
        alert('Please agree to the Terms of Service and Privacy Policy.');
        return false;
    }
    
    return true;
}

// Modal Functions
function showModal(message, details = '') {
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    const bookingDetails = document.getElementById('bookingDetails');
    
    if (modal && modalMessage) {
        modalMessage.textContent = message;
        if (bookingDetails && details) {
            bookingDetails.innerHTML = details;
        }
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with X button
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
});

// FAQ Toggle Function
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
            item.querySelector('.faq-answer').classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('active');
    answer.classList.toggle('active');
}

// Pricing Package Selection
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.pricing-card .cta-button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Only prevent default if it's not a link to booking page
            if (this.getAttribute('href') === 'booking.html') {
                return; // Let the link work normally
            }
            
            e.preventDefault();
            const packageName = this.closest('.pricing-card').querySelector('h3').textContent;
            
            // Store selected package in localStorage
            localStorage.setItem('selectedPackage', packageName);
            
            // Redirect to booking page
            window.location.href = 'booking.html';
        });
    });
    
    // Pre-select service on booking page if package was selected
    if (window.location.pathname.includes('booking.html')) {
        const selectedPackage = localStorage.getItem('selectedPackage');
        if (selectedPackage) {
            const serviceSelect = document.getElementById('serviceType');
            if (serviceSelect) {
                if (selectedPackage.includes('Essential')) {
                    serviceSelect.value = 'essential';
                } else if (selectedPackage.includes('Premium')) {
                    serviceSelect.value = 'premium';
                } else if (selectedPackage.includes('Luxury')) {
                    serviceSelect.value = 'luxury';
                }
            }
            // Clear the stored package
            localStorage.removeItem('selectedPackage');
        }
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .value-card, .team-member, .facility-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Real-time form validation
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(231, 76, 60)' && this.value.trim()) {
                this.style.borderColor = '#ddd';
            }
        });
    });
});

// Service type change handler for booking form
document.addEventListener('DOMContentLoaded', function() {
    const serviceSelect = document.getElementById('serviceType');
    if (serviceSelect) {
        serviceSelect.addEventListener('change', function() {
            const expressCheckbox = document.getElementById('expressService');
            if (expressCheckbox) {
                // Disable express service for packages that already include fast turnaround
                if (this.value === 'luxury' || this.value === 'premium') {
                    expressCheckbox.disabled = true;
                    expressCheckbox.checked = false;
                } else {
                    expressCheckbox.disabled = false;
                }
            }
        });
    }
});

// WhatsApp integration (if needed)
function openWhatsApp() {
    const phone = '27638152358'; // South African format
    const message = 'Hi! I would like to inquire about your laundry services.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Add WhatsApp click handlers
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.fa-whatsapp').forEach(icon => {
        icon.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            openWhatsApp();
        });
    });
});

// Print functionality
function printPage() {
    window.print();
}

// Add print button functionality if needed
document.addEventListener('DOMContentLoaded', function() {
    const printButtons = document.querySelectorAll('.print-btn');
    printButtons.forEach(button => {
        button.addEventListener('click', printPage);
    });
});
