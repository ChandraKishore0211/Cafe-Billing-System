// Menu page functionality

document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.getElementById('menu-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentCategory = 'all';

    // Load and display menu items
    function loadMenuItems(category = 'all') {
        const menuItems = AppUtils.getMenuItems();
        menuContainer.innerHTML = '';

        const filteredItems = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);

        if (filteredItems.length === 0) {
            menuContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #666;">No items found in this category.</p>';
            return;
        }

        filteredItems.forEach(item => {
            const card = createMenuItemCard(item);
            menuContainer.appendChild(card);
        });
    }

    // Create menu item card
    function createMenuItemCard(item) {
        const card = document.createElement('div');
        card.className = 'menu-item-card';
        const imageSrc = item.image || 'images/menu/placeholder.jpg';
        card.innerHTML = `
            <img
                src="${imageSrc}"
                alt="${item.name}"
                class="menu-item-image"
                loading="lazy"
                onerror="this.onerror=null;this.src='images/menu/placeholder.jpg'"
            >
            <div class="menu-item-info">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-category">${item.category}</div>
                <div class="menu-item-price">${AppUtils.formatCurrency(item.price)}</div>
            </div>
        `;

        card.addEventListener('click', () => {
            addToCart(item);
        });

        return card;
    }

    // Add item to cart
    function addToCart(item) {
        const cart = AppUtils.getCart();
        const existingItem = cart.find(cartItem => cartItem.itemId === item.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                itemId: item.id,
                name: item.name,
                price: item.price,
                quantity: 1
            });
        }

        AppUtils.saveCart(cart);
        AppUtils.updateCartCount();

        // Show feedback
        showNotification(`${item.name} added to cart!`);
    }

    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Category filter event listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update current category and reload
            currentCategory = btn.dataset.category;
            loadMenuItems(currentCategory);
        });
    });

    // Initial load
    loadMenuItems(currentCategory);
});

