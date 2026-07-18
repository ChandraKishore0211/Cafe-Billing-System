// Cart and billing functionality

document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const printBillBtn = document.getElementById('print-bill-btn');
    const payNowBtn = document.getElementById('pay-now-btn');
    const qrModal = document.getElementById('qr-code-modal');
    const closeModal = document.querySelector('.close');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');

    // Load and display cart
    function loadCart() {
        const cart = AppUtils.getCart();
        
        if (cart.length === 0) {
            cartContainer.style.display = 'none';
            emptyCartMessage.style.display = 'block';
            updateBillSummary(0);
            return;
        }

        cartContainer.style.display = 'block';
        emptyCartMessage.style.display = 'none';
        cartContainer.innerHTML = '';

        cart.forEach((item, index) => {
            const cartItem = createCartItemElement(item, index);
            cartContainer.appendChild(cartItem);
        });

        calculateBill();
    }

    // Create cart item element
    function createCartItemElement(item, index) {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${AppUtils.formatCurrency(item.price)} each</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        return div;
    }

    // Increase quantity
    window.increaseQuantity = function(index) {
        const cart = AppUtils.getCart();
        if (cart[index]) {
            cart[index].quantity += 1;
            AppUtils.saveCart(cart);
            AppUtils.updateCartCount();
            loadCart();
        }
    };

    // Decrease quantity
    window.decreaseQuantity = function(index) {
        const cart = AppUtils.getCart();
        if (cart[index] && cart[index].quantity > 1) {
            cart[index].quantity -= 1;
            AppUtils.saveCart(cart);
            AppUtils.updateCartCount();
            loadCart();
        }
    };

    // Remove from cart
    window.removeFromCart = function(index) {
        const cart = AppUtils.getCart();
        cart.splice(index, 1);
        AppUtils.saveCart(cart);
        AppUtils.updateCartCount();
        loadCart();
    };

    // Calculate bill
    function calculateBill() {
        const cart = AppUtils.getCart();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.05; // 5% tax
        const total = subtotal + tax;

        updateBillSummary(subtotal, tax, total);
    }

    // Update bill summary
    function updateBillSummary(subtotal = 0, tax = 0, total = 0) {
        subtotalEl.textContent = AppUtils.formatCurrency(subtotal);
        taxEl.textContent = AppUtils.formatCurrency(tax);
        totalEl.textContent = AppUtils.formatCurrency(total);
    }

    // Clear cart
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear the cart?')) {
            AppUtils.saveCart([]);
            AppUtils.updateCartCount();
            loadCart();
        }
    });

    // Print bill
    printBillBtn.addEventListener('click', () => {
        const cart = AppUtils.getCart();
        if (cart.length === 0) {
            alert('Cart is empty!');
            return;
        }
        window.print();
    });

    // Pay now - show QR code
    payNowBtn.addEventListener('click', () => {
        const cart = AppUtils.getCart();
        if (cart.length === 0) {
            alert('Cart is empty!');
            return;
        }
        qrModal.style.display = 'block';
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        qrModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === qrModal) {
            qrModal.style.display = 'none';
        }
    });

    // Confirm payment
    confirmPaymentBtn.addEventListener('click', () => {
        const cart = AppUtils.getCart();
        if (cart.length === 0) {
            alert('Cart is empty!');
            return;
        }

        // Calculate total
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.05;
        const total = subtotal + tax;

        // Create transaction
        const transaction = {
            id: AppUtils.generateId(),
            date: new Date().toISOString(),
            items: [...cart],
            subtotal: subtotal,
            tax: tax,
            total: total,
            timestamp: Date.now()
        };

        // Save transaction to sales
        const sales = AppUtils.getSales();
        sales.push(transaction);
        AppUtils.saveSales(sales);

        // Clear cart
        AppUtils.saveCart([]);
        AppUtils.updateCartCount();

        // Close modal
        qrModal.style.display = 'none';

        // Show success message
        alert('Payment successful! Transaction recorded.');
        loadCart();
    });

    // Initial load
    loadCart();
});

