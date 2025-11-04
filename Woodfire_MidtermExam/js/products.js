// Products Management functionality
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
    
    const productFormModal = document.getElementById('productFormModal');
    const addProductBtn = document.getElementById('addProductBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const productForm = document.getElementById('productForm');
    const productsTable = document.getElementById('productsTable');
    
    // Load products
    loadProducts();
    
    // Open modal for adding new product
    addProductBtn.addEventListener('click', function() {
        productForm.reset();
        document.getElementById('formTitle').textContent = 'Add New Product';
        document.getElementById('productId').value = '';
        productFormModal.style.display = 'block';
    });
    
    // Close modal
    closeModalBtn.addEventListener('click', function() {
        productFormModal.style.display = 'none';
    });
    
    // Submit product form
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const productId = document.getElementById('productId').value;
        const name = document.getElementById('name').value;
        const price = document.getElementById('price').value;
        const image = document.getElementById('image').value;
        
        let products = JSON.parse(localStorage.getItem('products') || '[]');
        
        if (productId) {
            // Update existing product
            const productIndex = products.findIndex(p => p.id == productId);
            if (productIndex !== -1) {
                products[productIndex].name = name;
                products[productIndex].price = parseFloat(price);
                products[productIndex].image = image;
            }
        } else {
            // Add new product
            const newProduct = {
                id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
                name: name,
                price: parseFloat(price),
                image: image,
                addedBy: currentUser.username,
                dateAdded: new Date().toISOString()
            };
            
            products.push(newProduct);
        }
        
        localStorage.setItem('products', JSON.stringify(products));
        productFormModal.style.display = 'none';
        loadProducts();
    });
    
    function loadProducts() {
        const products = JSON.parse(localStorage.getItem('products') || '[]');
        const tbody = productsTable.querySelector('tbody');
        tbody.innerHTML = '';
        
        products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.id}</td>
                <td><img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover;"></td>
                <td>${product.name}</td>
                <td>₱${product.price}</td>
                <td>${product.addedBy}</td>
                <td>${new Date(product.dateAdded).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-primary edit-product" data-id="${product.id}">Edit</button>
                    <button class="btn btn-danger delete-product" data-id="${product.id}">Delete</button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // Add event listeners to edit buttons
        document.querySelectorAll('.edit-product').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                editProduct(productId);
            });
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-product').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                deleteProduct(productId);
            });
        });
    }
    
    function editProduct(productId) {
        const products = JSON.parse(localStorage.getItem('products') || '[]');
        const product = products.find(p => p.id == productId);
        
        if (product) {
            document.getElementById('formTitle').textContent = 'Edit Product';
            document.getElementById('productId').value = product.id;
            document.getElementById('name').value = product.name;
            document.getElementById('price').value = product.price;
            document.getElementById('image').value = product.image;
            
            productFormModal.style.display = 'block';
        }
    }
    
    function deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            let products = JSON.parse(localStorage.getItem('products') || '[]');
            products = products.filter(p => p.id != productId);
            localStorage.setItem('products', JSON.stringify(products));
            loadProducts();
        }
    }
});