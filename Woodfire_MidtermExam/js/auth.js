// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');
    
    // Initialize users if not exists
    if (!localStorage.getItem('users')) {
        const initialUsers = [
            {
                id: 1,
                username: 'superadmin',
                password: 'admin123',
                role: 'superadmin',
                name: 'Super Administrator',
                status: 'active',
                dateAdded: new Date().toISOString()
            },
            {
                id: 2,
                username: 'cashier',
                password: 'cashier123',
                role: 'cashier',
                name: 'Cashier User',
                status: 'active',
                dateAdded: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(initialUsers));
    }
    
    // Check if user is already logged in
    if (localStorage.getItem('currentUser')) {
        window.location.href = 'dashboard.html';
    }
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        const users = JSON.parse(localStorage.getItem('users'));
        const user = users.find(u => u.username === username && u.password === password && u.status === 'active');
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            loginMessage.innerHTML = '<div class="message success">Login successful! Redirecting...</div>';
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            loginMessage.innerHTML = '<div class="message error">Invalid username or password!</div>';
        }
    });
});