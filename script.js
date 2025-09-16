// Initialize EmailJS (v4+)
// Replace "YOUR_EMAILJS_PUBLIC_KEY" with your actual EmailJS public key
(function() {
    emailjs.init({
        publicKey: "dVkT2bnHpn31JVHu7",
    });
})();
// Cart and Wishlist functionality
class PlantCart {
    constructor() {
        this.cart = [];
        this.wishlist = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateCartDisplay();
        this.updateWishlistDisplay();
    }

    bindEvents() {
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productData = {
                    id: e.target.dataset.id,
                    name: e.target.dataset.name,
                    price: parseFloat(e.target.dataset.price),
                    image: e.target.dataset.image
                };
                this.addToCart(productData);
            });
        });

          // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productData = {
                    id: e.target.dataset.id,
                    name: e.target.dataset.name,
                    price: parseFloat(e.target.dataset.price),
                    image: e.target.dataset.image
                };
                this.toggleWishlist(productData, e.target);
            });
        });

        // Cart icon click
        document.getElementById('cartIcon').addEventListener('click', () => {
            this.openCart();
        });

         // Wishlist icon click
        document.getElementById('wishlistIcon').addEventListener('click', () => {
            this.openWishlist();
        });
        // Hamburger menu click
        document.getElementById('hamburgerMenu').addEventListener('click', () => {
             this.openHamburgerMenu();
        });
        // Close hamburger menu
        document.getElementById('closeHamburger').addEventListener('click', () => {
            this.closeHamburgerMenu();
        });

        // Close cart
        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

         // Close wishlist
        document.getElementById('closeWishlist').addEventListener('click', () => {
            this.closeWishlist();
        });
        // Close modals on backdrop click
        document.getElementById('cartModal').addEventListener('click', (e) => {
            if (e.target.id === 'cartModal') {
                this.closeCart();
                  }
        });
        document.getElementById('wishlistModal').addEventListener('click', (e) => {
            if (e.target.id === 'wishlistModal') {
                this.closeWishlist();
            }
        });
         // Close hamburger menu on overlay click
        document.getElementById('hamburgerOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'hamburgerOverlay') {
                this.closeHamburgerMenu();
            }
        });

        // Customer form submission
        document.getElementById('customerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.processOrder();
        });

        // Success message close
        document.getElementById('closeSuccess').addEventListener('click', () => {
            this.closeSuccessMessage();
        });
    }

    addToCart(product) {
        // Check if product already exists in cart
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }

        this.updateCartDisplay();
        this.showAddToCartFeedback();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartDisplay();
        this.renderCartItems();
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Add animation to cart icon when item is added
        if (totalItems > 0) {
            cartCount.style.display = 'flex';
        } else {
            cartCount.style.display = 'none';
        }
    }

    calculateSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    calculateTotal() {
        const subtotal = this.calculateSubtotal();
        const shippingCharges = this.cart.length > 0 ? 200 : 0; // ₹200 shipping if cart has items
        return subtotal + shippingCharges;
    }

    openCart() {
        document.getElementById('cartModal').classList.add('active');
        this.renderCartItems();
        document.body.style.overflow = 'hidden';
    }

    closeCart() {
        document.getElementById('cartModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const shippingCharges = document.getElementById('shippingCharges');
        const cartTotal = document.getElementById('cartTotal');
        const paymentTotal = document.getElementById('paymentTotal');

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h4>Your cart is empty</h4>
                    <p>Add some beautiful plants to get started!</p>
                </div>
            `;
            cartSubtotal.textContent = '0.00';
            shippingCharges.textContent = '0.00';
            cartTotal.textContent = '0.00';
            if (paymentTotal) paymentTotal.textContent = '0.00';
            return;
        }

        cartItemsContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toFixed(2)} ${item.quantity > 1 ? `x ${item.quantity}` : ''}</div>
                </div>
                <button class="remove-item" onclick="plantCart.removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const subtotal = this.calculateSubtotal();
        const shipping = 200;
        const total = this.calculateTotal();

        cartSubtotal.textContent = subtotal.toFixed(2);
        shippingCharges.textContent = shipping.toFixed(2);
        cartTotal.textContent = total.toFixed(2);
        if (paymentTotal) paymentTotal.textContent = total.toFixed(2);
    }

    showAddToCartFeedback() {
        const cartIcon = document.getElementById('cartIcon');
        cartIcon.style.transform = 'scale(1.2)';
        cartIcon.style.backgroundColor = 'rgba(144, 238, 144, 0.3)';
        
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
            cartIcon.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        }, 300);
    }

    async processOrder() {
        if (this.cart.length === 0) {
            alert('Your cart is empty. Please add some items before placing an order.');
            return;
        }

        // Get form data
        const formData = new FormData(document.getElementById('customerForm'));
        const customerInfo = {
            customer_name: formData.get('customer_name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            pincode: formData.get('pincode')
        };

        // Validate form
        if (!this.validateCustomerInfo(customerInfo)) {
            return;
        }

        // Show loading
        this.showLoading();

        try {
            // Generate order ID and date
            const orderId = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
            const orderDate = new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            // Prepare order details
            const orderDetails = this.cart.map(item => 
                `${item.name} x ${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`
            ).join('\n');

            const subtotal = this.calculateSubtotal();
            const shipping = 200;
            const total = this.calculateTotal();

            const templateParams = {
                customer_name: customerInfo.customer_name,
                email: customerInfo.email,
                phone: customerInfo.phone,
                address: customerInfo.address,
                pincode: customerInfo.pincode,
                order: orderDetails,
                subtotal: subtotal.toFixed(2),
                shipping: shipping.toFixed(2),
                total: total.toFixed(2),
                order_id: orderId,
                order_date: orderDate
            };

            // Send email to admin
            await emailjs.send('service_o1cm7ka', 'template_8clpo4n', templateParams);

            // Send confirmation email to customer
            await emailjs.send('service_o1cm7ka', 'template_oxs1jx8', {
                ...templateParams,
                to_email: customerInfo.email
            });

            // Success - clear cart and show success message
            this.cart = [];
            this.updateCartDisplay();
            this.hideLoading();
            this.closeCart();
            this.showSuccessMessage();
            this.resetForm();

        } catch (error) {
            console.error('Order processing failed:', error);
            this.hideLoading();
            alert('Sorry, there was an error processing your order. Please try again or contact support.');
        }
    }

    validateCustomerInfo(info) {
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(info.email)) {
            alert('Please enter a valid email address.');
            return false;
        }

        // Phone validation (basic)
        if (info.phone.length < 10) {
            alert('Please enter a valid phone number.');
            return false;
        }
        // Name validation
        if (!info.customer_name || info.customer_name.trim().length < 2) {
            alert('Please enter your full name.');
            return false;
        }

        // Address validation
        if (info.address.trim().length < 10) {
            alert('Please enter a complete address.');
            return false;
        }

        // Pincode validation (6 digits)
        const pincodeRegex = /^[0-9]{6}$/;
        if (!pincodeRegex.test(info.pincode)) {
            alert('Please enter a valid 6-digit pincode.');
            return false;
        }

        return true;
    }

    showLoading() {
        document.getElementById('loadingOverlay').classList.add('active');
        document.getElementById('placeOrderBtn').disabled = true;
    }

    hideLoading() {
        document.getElementById('loadingOverlay').classList.remove('active');
        document.getElementById('placeOrderBtn').disabled = false;
    }

    showSuccessMessage() {
        document.getElementById('successMessage').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeSuccessMessage() {
        document.getElementById('successMessage').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    resetForm() {
        document.getElementById('customerForm').reset();
         }
    // Wishlist functionality
    toggleWishlist(product, button) {
        const existingItem = this.wishlist.find(item => item.id === product.id);
        
        if (existingItem) {
            this.removeFromWishlist(product.id);
            button.classList.remove('active');
        } else {
            this.addToWishlist(product);
            button.classList.add('active');
        }
    }
    addToWishlist(product) {
        const existingItem = this.wishlist.find(item => item.id === product.id);
        
        if (!existingItem) {
            this.wishlist.push(product);
            this.updateWishlistDisplay();
            this.showWishlistFeedback();
        }
    }
    removeFromWishlist(productId) {
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.updateWishlistDisplay();
        this.renderWishlistItems();
        
        // Update wishlist button state
        const wishlistBtn = document.querySelector(`.wishlist-btn[data-id="${productId}"]`);
        if (wishlistBtn) {
            wishlistBtn.classList.remove('active');
        }
    }
    updateWishlistDisplay() {
        const wishlistCount = document.getElementById('wishlistCount');
        const totalItems = this.wishlist.length;
        wishlistCount.textContent = totalItems;
        
        if (totalItems > 0) {
            wishlistCount.style.display = 'flex';
        } else {
            wishlistCount.style.display = 'none';
        }
    }
    openWishlist() {
        document.getElementById('wishlistModal').classList.add('active');
        this.renderWishlistItems();
        document.body.style.overflow = 'hidden';
    }
    closeWishlist() {
        document.getElementById('wishlistModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    renderWishlistItems() {
        const wishlistItemsContainer = document.getElementById('wishlistItems');
        if (this.wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = `
                <div class="empty-wishlist">
                    <i class="fas fa-heart"></i>
                    <h4>Your wishlist is empty</h4>
                    <p>Save your favorite plants for later!</p>
                </div>
            `;
            return;
        }
        wishlistItemsContainer.innerHTML = this.wishlist.map(item => `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="wishlist-item-info">
                    <div class="wishlist-item-name">${item.name}</div>
                    <div class="wishlist-item-price">₹${item.price.toFixed(2)}</div>
                </div>
                <div class="wishlist-item-actions">
                    <button class="move-to-cart" onclick="plantCart.moveToCartFromWishlist('${item.id}')">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="remove-wishlist-item" onclick="plantCart.removeFromWishlist('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    moveToCartFromWishlist(productId) {
        const product = this.wishlist.find(item => item.id === productId);
        if (product) {
            this.addToCart(product);
            this.removeFromWishlist(productId);
        }
    }
    showWishlistFeedback() {
        const wishlistIcon = document.getElementById('wishlistIcon');
        wishlistIcon.style.transform = 'scale(1.2)';
        wishlistIcon.style.backgroundColor = 'rgba(255, 107, 138, 0.3)';
        
        setTimeout(() => {
            wishlistIcon.style.transform = 'scale(1)';
            wishlistIcon.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        }, 300);
    }
    // Hamburger menu functionality
     openHamburgerMenu() {
        const overlay = document.getElementById('hamburgerOverlay');
        const strips = overlay.querySelectorAll('.menu-strip');
        
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset animations
        strips.forEach(strip => {
            strip.classList.remove('animate');
        });
        
        // Animate strips one by one
        strips.forEach((strip, index) => {
            const delay = parseInt(strip.dataset.delay);
            setTimeout(() => {
                strip.classList.add('animate');
            }, delay);
        });
    }
    closeHamburgerMenu() {
        const overlay = document.getElementById('hamburgerOverlay');
        const strips = overlay.querySelectorAll('.menu-strip');
        
        // Remove animations
        strips.forEach(strip => {
            strip.classList.remove('animate');
        });
        
        // Close overlay after animation
        setTimeout(() => {
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }, 200);
    }
}

// Initialize cart when page loads
let plantCart;
document.addEventListener('DOMContentLoaded', () => {
    plantCart = new PlantCart();
    
    // Add smooth scrolling for better UX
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

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const cartModal = document.getElementById('cartModal');
            const wishlistModal = document.getElementById('wishlistModal');
            const successMessage = document.getElementById('successMessage');
             const hamburgerOverlay = document.getElementById('hamburgerOverlay');
            
            if (cartModal.classList.contains('active')) {
                plantCart.closeCart();
            }
            if (wishlistModal.classList.contains('active')) {
                plantCart.closeWishlist();
            }
            
            if (successMessage.classList.contains('active')) {
                plantCart.closeSuccessMessage();
                 }
            
            if (hamburgerOverlay.classList.contains('active')) {
                plantCart.closeHamburgerMenu();
            }
        }
    });

    // Add loading animation to images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            console.warn('Failed to load image:', this.src);
        });
    });
});

// Add intersection observer for scroll animations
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

// Observe product cards for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});





























