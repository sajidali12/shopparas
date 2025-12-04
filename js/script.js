// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && menuToggle) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    }
});

// Product Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        // Filter products
        productCards.forEach(card => {
            const productCategory = card.getAttribute('data-category');

            if (category === 'all' || productCategory === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Add to Cart Functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.btn-add-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        // Increment cart count
        cartCount++;
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }

        // Add animation to button
        button.textContent = 'Added!';
        button.style.backgroundColor = '#27ae60';

        // Reset button after 1.5 seconds
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.backgroundColor = '';
        }, 1500);

        // Add animation to cart icon
        const cartIcon = document.querySelector('.fa-shopping-cart');
        if (cartIcon) {
            cartIcon.parentElement.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.parentElement.style.transform = 'scale(1)';
            }, 300);
        }
    });
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Only prevent default for valid anchors (not just "#")
        if (href !== '#' && href !== '#search' && href !== '#cart') {
            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        }
    });
});

// Form Validation
const contactForm = document.querySelector('.contact-form');
const newsletterForms = document.querySelectorAll('.newsletter-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Simple validation
        if (name && email && message) {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = form.querySelector('input[type="email"]').value;

        if (email) {
            alert('Thank you for subscribing to our newsletter!');
            form.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });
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

// Observe product cards and category cards
document.querySelectorAll('.product-card, .category-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Create placeholder image dynamically if needed
function createPlaceholderImage() {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');

    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, 400, 400);
    gradient.addColorStop(0, '#2c7a3f');
    gradient.addColorStop(1, '#1e5a2d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 400);

    // Add text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Product Image', 200, 200);

    return canvas.toDataURL();
}

// Replace failed images with placeholder
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        if (!this.src.includes('placeholder.jpg')) {
            // Try to load placeholder.jpg first
            this.src = 'img/placeholder.jpg';

            // If placeholder.jpg also fails, use generated image
            this.addEventListener('error', function() {
                this.src = createPlaceholderImage();
            }, { once: true });
        }
    });
});

// Initialize cart count from localStorage
if (localStorage.getItem('cartCount')) {
    cartCount = parseInt(localStorage.getItem('cartCount'));
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Save cart count to localStorage
window.addEventListener('beforeunload', () => {
    localStorage.setItem('cartCount', cartCount);
});
