// Reports functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display user info in header
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role;
    
    // Show user management link only for superadmin
    if (currentUser.role === 'superadmin') {
        document.getElementById('usersLink').style.display = 'block';
    }
    
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
    
    const dateStart = document.getElementById('dateStart');
    const dateEnd = document.getElementById('dateEnd');
    const filterBtn = document.getElementById('filterBtn');
    const resetBtn = document.getElementById('resetBtn');
    const printBtn = document.getElementById('printBtn');
    const reportsTable = document.getElementById('reportsTable');
    
    // Set default date range (last 30 days)
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    
    dateStart.value = startDate.toISOString().split('T')[0];
    dateEnd.value = endDate.toISOString().split('T')[0];
    
    // Load reports
    loadReports();
    
    // Filter reports
    filterBtn.addEventListener('click', function() {
        loadReports();
    });
    
    // Reset filters
    resetBtn.addEventListener('click', function() {
        dateStart.value = startDate.toISOString().split('T')[0];
        dateEnd.value = endDate.toISOString().split('T')[0];
        loadReports();
    });
    
    // Print PDF
    printBtn.addEventListener('click', function() {
        printPDF();
    });
    
    function loadReports() {
        const start = dateStart.value;
        const end = dateEnd.value;
        
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const filteredOrders = orders.filter(order => {
            const orderDate = order.date.split('T')[0];
            return orderDate >= start && orderDate <= end;
        });
        
        const tbody = reportsTable.querySelector('tbody');
        tbody.innerHTML = '';
        
        let grandTotal = 0;
        
        filteredOrders.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.id}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>${order.cashier}</td>
                <td>${Object.keys(order.items).length}</td>
                <td>₱${order.total.toFixed(2)}</td>
            `;
            
            tbody.appendChild(row);
            grandTotal += order.total;
        });
        
        // Add total row
        const totalRow = document.createElement('tr');
        totalRow.className = 'total-row';
        totalRow.innerHTML = `
            <td colspan="4" style="text-align: right; font-weight: bold;">Total:</td>
            <td style="font-weight: bold;">₱${grandTotal.toFixed(2)}</td>
        `;
        
        tbody.appendChild(totalRow);
    }
    
    function printPDF() {
        // In a real application, this would generate a PDF
        // For this demo, we'll just open a print dialog
        window.print();
    }
});