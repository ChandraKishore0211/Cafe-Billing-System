// Admin CRUD operations

document.addEventListener('DOMContentLoaded', () => {
    const menuForm = document.getElementById('menu-item-form');
    const itemIdInput = document.getElementById('item-id');
    const itemNameInput = document.getElementById('item-name');
    const itemCategoryInput = document.getElementById('item-category');
    const itemPriceInput = document.getElementById('item-price');
    const itemImageInput = document.getElementById('item-image');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const formTitle = document.getElementById('form-title');
    const menuItemsList = document.getElementById('menu-items-list');

    let editingItemId = null;

    // Load and display menu items
    function loadMenuItems() {
        const menuItems = AppUtils.getMenuItems();
        menuItemsList.innerHTML = '';

        if (menuItems.length === 0) {
            menuItemsList.innerHTML = '<p class="empty-state">No menu items. Add your first item!</p>';
            return;
        }

        menuItems.forEach(item => {
            const itemCard = createMenuItemCard(item);
            menuItemsList.appendChild(itemCard);
        });
    }

    // Create menu item card for admin
    function createMenuItemCard(item) {
        const div = document.createElement('div');
        div.className = 'admin-item-card';
        div.innerHTML = `
            <div class="admin-item-info">
                <img src="${item.image || 'https://via.placeholder.com/300x200?text=No+Image'}" 
                     alt="${item.name}" 
                     class="admin-item-image"
                     onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <div class="admin-item-details">
                    <h3>${item.name}</h3>
                    <p><strong>Category:</strong> ${item.category}</p>
                    <p><strong>Price:</strong> ${AppUtils.formatCurrency(item.price)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-primary btn-small" onclick="editMenuItem('${item.id}')">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteMenuItem('${item.id}')">Delete</button>
            </div>
        `;
        return div;
    }

    // Edit menu item
    window.editMenuItem = function(id) {
        const menuItems = AppUtils.getMenuItems();
        const item = menuItems.find(i => i.id === id);
        
        if (item) {
            editingItemId = id;
            itemIdInput.value = id;
            itemNameInput.value = item.name;
            itemCategoryInput.value = item.category;
            itemPriceInput.value = item.price;
            itemImageInput.value = item.image || '';

            formTitle.textContent = 'Edit Menu Item';
            submitBtn.textContent = 'Update Item';
            cancelBtn.style.display = 'inline-block';
        }
    };

    // Delete menu item
    window.deleteMenuItem = function(id) {
        if (confirm('Are you sure you want to delete this item?')) {
            const menuItems = AppUtils.getMenuItems();
            const filteredItems = menuItems.filter(item => item.id !== id);
            AppUtils.saveMenuItems(filteredItems);
            loadMenuItems();
        }
    };

    // Form submit handler
    menuForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = itemNameInput.value.trim();
        const category = itemCategoryInput.value;
        const price = parseFloat(itemPriceInput.value);
        const image = itemImageInput.value.trim();

        // Validation
        if (!name || !category || !price || price <= 0) {
            alert('Please fill in all fields with valid values.');
            return;
        }

        const menuItems = AppUtils.getMenuItems();

        if (editingItemId) {
            // Update existing item
            const itemIndex = menuItems.findIndex(item => item.id === editingItemId);
            if (itemIndex !== -1) {
                menuItems[itemIndex] = {
                    ...menuItems[itemIndex],
                    name,
                    category,
                    price,
                    image: image || menuItems[itemIndex].image
                };
                AppUtils.saveMenuItems(menuItems);
                alert('Menu item updated successfully!');
            }
        } else {
            // Create new item
            const newItem = {
                id: AppUtils.generateId(),
                name,
                category,
                price,
                image: image || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(name)
            };
            menuItems.push(newItem);
            AppUtils.saveMenuItems(menuItems);
            alert('Menu item added successfully!');
        }

        // Reset form
        resetForm();
        loadMenuItems();
    });

    // Cancel edit
    cancelBtn.addEventListener('click', () => {
        resetForm();
    });

    // Reset form
    function resetForm() {
        editingItemId = null;
        menuForm.reset();
        itemIdInput.value = '';
        formTitle.textContent = 'Add New Menu Item';
        submitBtn.textContent = 'Add Item';
        cancelBtn.style.display = 'none';
    }

    // Initial load
    loadMenuItems();
});

