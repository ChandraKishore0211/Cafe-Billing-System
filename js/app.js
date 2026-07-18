// Core application utilities and localStorage helpers

// LocalStorage Keys
const STORAGE_KEYS = {
    MENU_ITEMS: 'cafekitchen_menuItems',
    CART: 'cafekitchen_cart',
    SALES: 'cafekitchen_sales'
};

// Utility Functions
const AppUtils = {
    // Generate unique ID
    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Get data from localStorage
    getStorage: (key) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    },

    // Set data to localStorage
    setStorage: (key, data) => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error writing to localStorage:', error);
            return false;
        }
    },

    // Get menu items
    getMenuItems: () => {
        return AppUtils.getStorage(STORAGE_KEYS.MENU_ITEMS) || [];
    },

    // Save menu items
    saveMenuItems: (items) => {
        return AppUtils.setStorage(STORAGE_KEYS.MENU_ITEMS, items);
    },

    // Get cart
    getCart: () => {
        return AppUtils.getStorage(STORAGE_KEYS.CART) || [];
    },

    // Save cart
    saveCart: (cart) => {
        return AppUtils.setStorage(STORAGE_KEYS.CART, cart);
    },

    // Get sales
    getSales: () => {
        return AppUtils.getStorage(STORAGE_KEYS.SALES) || [];
    },

    // Save sales
    saveSales: (sales) => {
        return AppUtils.setStorage(STORAGE_KEYS.SALES, sales);
    },

    // Format currency
    formatCurrency: (amount) => {
        return `₹${parseFloat(amount).toFixed(2)}`;
    },

    // Format date
    formatDate: (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    // Update cart count in navigation
    updateCartCount: () => {
        const cart = AppUtils.getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(el => {
            if (el) el.textContent = totalItems;
        });
    },

    // Initialize default menu items if empty
    initializeDefaultMenu: () => {
        const menuItems = AppUtils.getMenuItems();
        if (menuItems.length === 0) {
            const defaultItems = [
                // Cakes
                { id: AppUtils.generateId(), name: 'Chocolate Cake', category: 'Cakes', price: 150.00, image: 'image.png' },
                { id: AppUtils.generateId(), name: 'Strawberry Cake', category: 'Cakes', price: 140.00, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&h=300' },

                // Tea
                { id: AppUtils.generateId(), name: 'Black Tea', category: 'Tea', price: 10.00, image: 'https://images.unsplash.com/photo-1506807803488-8eafc15323c5?auto=format&fit=crop&w=400&h=300' },
                { id: AppUtils.generateId(), name: 'Masala Chai', category: 'Tea', price: 12.00, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&h=300' },

                // Coffee
                { id: AppUtils.generateId(), name: 'Hot Coffee', category: 'Coffee', price: 20.00, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&h=300' },
                { id: AppUtils.generateId(), name: 'Cold Coffee', category: 'Coffee', price: 30.00, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&h=300' },
                { id: AppUtils.generateId(), name: 'Cappuccino', category: 'Coffee', price: 35.00, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&h=300' },

                // Biscuits
                { id: AppUtils.generateId(), name: 'Cookies', category: 'Biscuits', price: 10.00, image: 'https://images.unsplash.com/photo-1589308078055-630c8be63458?auto=format&fit=crop&w=400&h=300' }
            ];
            AppUtils.saveMenuItems(defaultItems);
        }
    }
};

// Mobile menu toggle functionality
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.main-nav') || document.querySelector('nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-nav-open');
            // Animate hamburger icon
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (nav.classList.contains('mobile-nav-open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a link
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-nav-open');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    AppUtils.initializeDefaultMenu();
    AppUtils.updateCartCount();
    initMobileMenu();
});

