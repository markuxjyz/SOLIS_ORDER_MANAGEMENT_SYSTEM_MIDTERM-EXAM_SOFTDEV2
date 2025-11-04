// User Management functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in and is superadmin
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'superadmin') {
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Display user info in header
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role;
    
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
    
    const userFormModal = document.getElementById('userFormModal');
    const addUserBtn = document.getElementById('addUserBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const userForm = document.getElementById('userForm');
    const usersTable = document.getElementById('usersTable');
    
    // Load users
    loadUsers();
    
    // Open modal for adding new user
    addUserBtn.addEventListener('click', function() {
        userForm.reset();
        document.getElementById('formTitle').textContent = 'Add New User';
        document.getElementById('userId').value = '';
        userFormModal.style.display = 'block';
    });
    
    // Close modal
    closeModalBtn.addEventListener('click', function() {
        userFormModal.style.display = 'none';
    });
    
    // Submit user form
    userForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userId = document.getElementById('userId').value;
        const name = document.getElementById('name').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        
        let users = JSON.parse(localStorage.getItem('users'));
        
        if (userId) {
            // Update existing user
            const userIndex = users.findIndex(u => u.id == userId);
            if (userIndex !== -1) {
                users[userIndex].name = name;
                users[userIndex].username = username;
                if (password) {
                    users[userIndex].password = password;
                }
                users[userIndex].role = role;
            }
        } else {
            // Add new user
            const newUser = {
                id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
                name: name,
                username: username,
                password: password,
                role: role,
                status: 'active',
                dateAdded: new Date().toISOString()
            };
            
            users.push(newUser);
        }
        
        localStorage.setItem('users', JSON.stringify(users));
        userFormModal.style.display = 'none';
        loadUsers();
    });
    
    function loadUsers() {
        const users = JSON.parse(localStorage.getItem('users'));
        const tbody = usersTable.querySelector('tbody');
        tbody.innerHTML = '';
        
        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.username}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>${new Date(user.dateAdded).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-primary edit-user" data-id="${user.id}">Edit</button>
                    ${user.id !== 1 ? `<button class="btn ${user.status === 'active' ? 'btn-danger' : 'btn-success'} toggle-user" data-id="${user.id}">${user.status === 'active' ? 'Suspend' : 'Activate'}</button>` : ''}
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // Add event listeners to edit buttons
        document.querySelectorAll('.edit-user').forEach(button => {
            button.addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                editUser(userId);
            });
        });
        
        // Add event listeners to toggle buttons
        document.querySelectorAll('.toggle-user').forEach(button => {
            button.addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                toggleUserStatus(userId);
            });
        });
    }
    
    function editUser(userId) {
        const users = JSON.parse(localStorage.getItem('users'));
        const user = users.find(u => u.id == userId);
        
        if (user) {
            document.getElementById('formTitle').textContent = 'Edit User';
            document.getElementById('userId').value = user.id;
            document.getElementById('name').value = user.name;
            document.getElementById('username').value = user.username;
            document.getElementById('password').value = '';
            document.getElementById('role').value = user.role;
            
            userFormModal.style.display = 'block';
        }
    }
    
    function toggleUserStatus(userId) {
        const users = JSON.parse(localStorage.getItem('users'));
        const userIndex = users.findIndex(u => u.id == userId);
        
        if (userIndex !== -1) {
            users[userIndex].status = users[userIndex].status === 'active' ? 'suspended' : 'active';
            localStorage.setItem('users', JSON.stringify(users));
            loadUsers();
        }
    }
});