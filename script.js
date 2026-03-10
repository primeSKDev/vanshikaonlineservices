// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate burger lines
    burger.children[0].classList.toggle('toggle');
    burger.children[1].classList.toggle('toggle');
    burger.children[2].classList.toggle('toggle');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Payment Modal Functions
const paymentModal = document.getElementById('paymentModal');
const paymentForm = document.getElementById('paymentForm');
const productNameEl = document.getElementById('productName');
const productPriceEl = document.getElementById('productPrice');
const payAmountEl = document.getElementById('payAmount');
const cardDetails = document.getElementById('cardDetails');
const paymentOptions = document.querySelectorAll('input[name="payment"]');

let currentProduct = '';
let currentPrice = 0;

function openPaymentModal(productName, price) {
    currentProduct = productName;
    currentPrice = price;
    
    productNameEl.textContent = productName;
    productPriceEl.textContent = '₹' + price;
    payAmountEl.textContent = '₹' + price;
    
    paymentModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePaymentModal() {
    paymentModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    paymentForm.reset();
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === paymentModal) {
        closePaymentModal();
    }
});

// Handle payment method selection
paymentOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        if (e.target.value !== 'card') {
            cardDetails.style.display = 'none';
        } else {
            cardDetails.style.display = 'block';
        }
    });
});

// Payment form submission
paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(paymentForm);
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Simulate payment processing
    const submitBtn = document.querySelector('.btn-pay');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Show success message
        alert(`Payment Successful!\n\nProduct: ${currentProduct}\nAmount: ₹${currentPrice}\nPayment Method: ${paymentMethod.toUpperCase()}\n\nThank you for your order! We will contact you soon for delivery details.`);
        
        // Reset and close modal
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        closePaymentModal();
    }, 2000);
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for contacting us! We will get back to you within 24 hours.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 62, 80, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = '#2c3e50';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards, product cards, and testimonial cards
document.querySelectorAll('.service-card, .product-card, .testimonial-card, .gallery-item, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Active navigation highlighting
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Add active style for navigation
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-links a.active {
        color: #e74c3c;
        position: relative;
    }
    .nav-links a.active::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 30px;
        height: 2px;
        background: #e74c3c;
    }
`;
document.head.appendChild(activeStyle);

// Console welcome message
console.log('%c Welcome to Vanshika Enterprises! ', 'background: #2c3e50; color: #fff; font-size: 16px; padding: 10px;');
console.log('%c Your complete designing & printing solutions partner ', 'color: #27ae60; font-size: 12px;');
