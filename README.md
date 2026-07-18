# Cafe Kitchen Billing Website

A complete cafe billing system built with HTML, CSS, and JavaScript. Features menu management, cart functionality, billing, payment processing, and sales reporting.

## Features

### 🍽️ Menu Page (index.html)
- Display menu items organized by categories (Puffs, Cakes, Tea, Coffee, Biscuits, Snacks)
- Category filtering
- Click items to add to cart
- Responsive grid layout

### 🛒 Cart & Billing (cart.html)
- View cart items with quantity controls
- Increase/decrease item quantities
- Remove items from cart
- Automatic bill calculation (subtotal, 5% tax, total)
- **Pay Now** button with QR code payment
- **Print Bill** functionality
- **Clear Cart** option

### ⚙️ Admin Panel (admin.html)
- **Create** new menu items
- **Read** all menu items
- **Update** existing menu items
- **Delete** menu items with confirmation
- Manage categories and prices
- Image URL support

### 📊 Sales Report (sales-report.html)
- Monthly sales summary
- Total sales amount
- Total transactions count
- Average order value
- Month selector (last 12 months)
- Detailed transaction list

## Data Storage

All data is stored in browser localStorage:
- Menu items persist across sessions
- Cart data is saved
- Sales transactions are recorded

## Getting Started

1. Open `index.html` in a web browser
2. The website will automatically initialize with sample menu items
3. Start browsing the menu and adding items to cart

## File Structure

```
.
├── index.html          # Menu page
├── cart.html           # Cart and billing page
├── admin.html          # Admin panel
├── sales-report.html   # Sales report page
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── app.js          # Core utilities and localStorage helpers
│   ├── menu.js         # Menu page functionality
│   ├── cart.js         # Cart and billing functionality
│   ├── admin.js         # Admin CRUD operations
│   └── sales.js        # Sales report functionality
└── images/
    └── qr-code.svg     # QR code placeholder
```

## Usage

### Adding Items to Cart
1. Navigate to the Menu page
2. Click on any menu item to add it to cart
3. Items are automatically added with quantity 1

### Managing Cart
1. Go to Cart page
2. Use +/- buttons to adjust quantities
3. Click "Remove" to delete items
4. View bill summary on the right

### Processing Payment
1. Click "Pay Now" button
2. QR code modal will appear
3. Click "Confirm Payment" to complete transaction
4. Transaction is saved to sales data
5. Cart is automatically cleared

### Managing Menu (Admin)
1. Navigate to Admin page
2. Fill the form to add new items
3. Click "Edit" on any item to modify
4. Click "Delete" to remove items

### Viewing Sales Report
1. Go to Sales Report page
2. Select a month from dropdown
3. View summary totals and transaction details

## Customization

### Adding QR Code
Replace `images/qr-code.svg` with your actual QR code image, or update the image source in `cart.html`.

### Modifying Tax Rate
Edit the tax calculation in `js/cart.js` (currently set to 5%).

### Changing Categories
Update category options in:
- `index.html` (filter buttons)
- `admin.html` (category dropdown)
- `js/app.js` (default menu items)

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- localStorage API
- CSS Grid and Flexbox

## Notes

- All data is stored locally in the browser
- Clearing browser data will reset all information
- For production use, consider implementing a backend database

