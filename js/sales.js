// Sales report functionality

document.addEventListener('DOMContentLoaded', () => {
    const monthSelect = document.getElementById('month-select');
    const totalSalesEl = document.getElementById('total-sales');
    const totalTransactionsEl = document.getElementById('total-transactions');
    const avgOrderValueEl = document.getElementById('avg-order-value');
    const salesList = document.getElementById('sales-list');
    const noSalesMessage = document.getElementById('no-sales-message');

    // Generate month options
    function generateMonthOptions() {
        const currentDate = new Date();
        const months = [];
        
        // Generate last 12 months
        for (let i = 0; i < 12; i++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
            const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const monthName = date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long' });
            months.push({ value: monthYear, label: monthName });
        }

        monthSelect.innerHTML = '<option value="">Select Month</option>';
        months.forEach((month, index) => {
            const option = document.createElement('option');
            option.value = month.value;
            option.textContent = month.label;
            if (index === 0) option.selected = true; // Select current month
            monthSelect.appendChild(option);
        });

        // Set default to current month
        if (months.length > 0) {
            monthSelect.value = months[0].value;
            loadSalesReport(months[0].value);
        }
    }

    // Load sales report
    function loadSalesReport(monthYear) {
        if (!monthYear) {
            clearReport();
            return;
        }

        const [year, month] = monthYear.split('-').map(Number);
        const sales = AppUtils.getSales();

        // Filter sales for selected month
        const monthSales = sales.filter(sale => {
            const saleDate = new Date(sale.date);
            return saleDate.getFullYear() === year && saleDate.getMonth() + 1 === month;
        });

        if (monthSales.length === 0) {
            showNoSales();
            return;
        }

        // Calculate totals
        const totalSales = monthSales.reduce((sum, sale) => sum + sale.total, 0);
        const totalTransactions = monthSales.length;
        const avgOrderValue = totalSales / totalTransactions;

        // Update summary
        totalSalesEl.textContent = AppUtils.formatCurrency(totalSales);
        totalTransactionsEl.textContent = totalTransactions;
        avgOrderValueEl.textContent = AppUtils.formatCurrency(avgOrderValue);

        // Display sales list
        displaySalesList(monthSales);
    }

    // Display sales list
    function displaySalesList(sales) {
        salesList.style.display = 'block';
        noSalesMessage.style.display = 'none';
        salesList.innerHTML = '';

        // Sort by date (newest first)
        const sortedSales = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedSales.forEach(sale => {
            const saleItem = document.createElement('div');
            saleItem.className = 'sales-item';
            
            const itemsList = sale.items.map(item => 
                `${item.name} (${item.quantity}x)`
            ).join(', ');

            saleItem.innerHTML = `
                <div class="sales-item-header">
                    <div>
                        <strong>Transaction #${sale.id.substr(0, 8)}</strong>
                        <div class="sales-item-date">${AppUtils.formatDate(sale.date)}</div>
                    </div>
                    <div class="sales-item-total">${AppUtils.formatCurrency(sale.total)}</div>
                </div>
                <div class="sales-item-items">
                    <strong>Items:</strong> ${itemsList}
                </div>
                <div style="margin-top: 0.5rem; font-size: 0.85rem; color: #666;">
                    Subtotal: ${AppUtils.formatCurrency(sale.subtotal)} | 
                    Tax: ${AppUtils.formatCurrency(sale.tax)}
                </div>
            `;

            salesList.appendChild(saleItem);
        });
    }

    // Show no sales message
    function showNoSales() {
        salesList.style.display = 'none';
        noSalesMessage.style.display = 'block';
        totalSalesEl.textContent = AppUtils.formatCurrency(0);
        totalTransactionsEl.textContent = '0';
        avgOrderValueEl.textContent = AppUtils.formatCurrency(0);
    }

    // Clear report
    function clearReport() {
        showNoSales();
    }

    // Month select change handler
    monthSelect.addEventListener('change', (e) => {
        loadSalesReport(e.target.value);
    });

    // Initialize
    generateMonthOptions();
});

