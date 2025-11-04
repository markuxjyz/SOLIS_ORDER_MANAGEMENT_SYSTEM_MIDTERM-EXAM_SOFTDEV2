// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    const userRole = document.getElementById('userRole');
    const logoutBtn = document.getElementById('logoutBtn');
    const usersLink = document.getElementById('usersLink');
    
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display user info
    userName.textContent = currentUser.name;
    userRole.textContent = currentUser.role;
    
    // Show user management link only for superadmin
    if (currentUser.role === 'superadmin') {
        usersLink.style.display = 'block';
    }
    
    // Load dashboard stats
    loadDashboardStats();
    
    // Logout functionality
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
    
    function loadDashboardStats() {
        // Load today's sales
        const today = new Date().toISOString().split('T')[0];
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const todayOrders = orders.filter(order => order.date.split('T')[0] === today);
        const todaySales = todayOrders.reduce((total, order) => total + order.total, 0);
        
        document.getElementById('todaySales').textContent = `₱${todaySales.toFixed(2)}`;
        document.getElementById('totalOrders').textContent = orders.length;
        
        // Load total products
        const products = JSON.parse(localStorage.getItem('products') || '[]');
        document.getElementById('totalProducts').textContent = products.length;
    }
});