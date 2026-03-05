// Main JavaScript file for E-commerce Website

// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const moonIcon = '<i class="fas fa-moon"></i>';
    const sunIcon = '<i class="fas fa-sun"></i>';

    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = sunIcon;
    } else {
        body.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = moonIcon;
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = moonIcon;
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = sunIcon;
            localStorage.setItem('theme', 'dark');
        }
    });

    // Sample product data
    const products = [
        {
            id: 1,
            title: "Wireless Headphones",
            price: 99.99,
            image: "https://via.placeholder.com/250x200?text=Headphones",
            description: "High-quality wireless headphones with noise cancellation."
        },
        {
            id: 2,
            title: "Smart Watch",
            price: 199.99,
            image: "https://via.placeholder.com/250x200?text=Smart+Watch",
            description: "Feature-rich smartwatch with health monitoring."
        },
        {
            id: 3,
            title: "Bluetooth Speaker",
            price: 79.99,
            image: "https://via.placeholder.com/250x200?text=Speaker",
            description: "Portable Bluetooth speaker with excellent sound quality."
        },
        {
            id: 4,
            title: "Gaming Mouse",
            price: 49.99,
            image: "https://via.placeholder.com/250x200?text=Gaming+Mouse",
            description: "Ergonomic gaming mouse with customizable RGB lighting."
        },
        {
            id: 5,
            title: "Laptop Stand",
            price: 39.99,
            image: "https://via.placeholder.com/250x200?text=Laptop+Stand",
            description: "Adjustable laptop stand for better ergonomics."
        },
        {
            id: 6,
            title: "Phone Case",
            price: 24.99,
            image: "https://via.placeholder.com/250x200?text=Phone+Case",
            description: "Protective phone case with stylish design."
        }
    ];

    // Render products
    const productsGrid = document.getElementById('productsGrid');
    
    if (productsGrid) {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });
    }

    // Cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();

    // Add to cart event listeners
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({...product, quantity: 1});
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            alert(`${product.title} added to cart!`);
        }
    }

    function updateCartCount() {
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});