// POS functionality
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
    
    // Load products
    loadProducts();
    
    const orderedItemsContainer = document.getElementById("ordered-items-container");
    const totalElement = document.querySelector(".total");
    const paymentInput = document.querySelector(".payment-input");
    const payButton = document.querySelector(".pay-btn");
    
    let orderItems = {};
    let total = 0;
    
    // Update order UI function
    function updateOrderUI() {
        // Clear the container
        orderedItemsContainer.innerHTML = "";
        
        // Reset total
        total = 0;
        
        // Add each item to the UI
        for (const [name, item] of Object.entries(orderItems)) {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const orderItemElement = document.createElement("div");
            orderItemElement.className = "ordered-item";
            orderItemElement.innerHTML = `
                <div class="ordered-item-name">${name}</div>
                <div class="ordered-item-qty">Qty: ${item.quantity} × ₱${item.price} = ₱${itemTotal}</div>
            `;
            
            orderedItemsContainer.appendChild(orderItemElement);
        }
        
        // Update total display
        totalElement.textContent = `Total: ₱${total}`;
    }
    
    // Payment functionality
    payButton.addEventListener("click", function () {
        const paymentAmount = parseFloat(paymentInput.value);
        
        if (isNaN(paymentAmount)) {
            alert("Please enter a valid amount.");
            return;
        }
        
        if (paymentAmount >= total) {
            const change = paymentAmount - total;
            alert(`Thanks for ordering! Here's your ₱${change} change.`);
            
            // Save order to localStorage
            saveOrder();
            
            // Reset order after successful payment
            orderItems = {};
            updateOrderUI();
            paymentInput.value = "";
        } else {
            alert("Not enough balance. Please try again.");
        }
    });
    
    function saveOrder() {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const order = {
            id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
            items: {...orderItems},
            total: total,
            date: new Date().toISOString(),
            cashier: currentUser.name,
            cashierId: currentUser.id
        };
        
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    
    function loadProducts() {
        // Check if products exist in localStorage
        let products = JSON.parse(localStorage.getItem('products'));
        
        // If no products, create default ones
        if (!products || products.length === 0) {
            products = [
                {
                    id: 1,
                    name: "Hickory-Smoked Ribeye",
                    price: 750,
                    image: "https://i.pinimg.com/1200x/0d/b3/8f/0db38f594fc2e87e4c86044c2e3cb451.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 2,
                    name: "Campfire BBQ Burger",
                    price: 420,
                    image: "https://i.pinimg.com/736x/6a/ce/68/6ace685a4a3f7a439c5ef80caa26efae.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 3,
                    name: "Grilled Portobello Melt (Vegan)",
                    price: 320,
                    image: "https://i.pinimg.com/1200x/9e/da/fd/9edafd05b7fae1b264472aa65bd4d0ad.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 4,
                    name: "Forest Bounty Green Salad",
                    price: 320,
                    image: "https://i.pinimg.com/736x/4b/b8/ba/4bb8ba8aa9a44bb8f1d3b24776c16b1a.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 5,
                    name: "Woodfire Chicken Skillet",
                    price: 460,
                    image: "https://i.pinimg.com/736x/11/05/e8/1105e8b148e391090c3f2ed9ee0da08e.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 6,
                    name: "Smoked Maple Salmon",
                    price: 620,
                    image: "https://i.pinimg.com/736x/cd/12/7a/cd127aaa5cbad4f33887607bb8fc39b4.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 7,
                    name: "Rustic Truffle Fries",
                    price: 240,
                    image: "https://i.pinimg.com/736x/3d/ba/d8/3dbad8081bbbef666915d85523650de0.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 8,
                    name: "Campfire S'mores Pie",
                    price: 290,
                    image: "https://i.pinimg.com/1200x/31/3b/8b/313b8b07497f4014e05fe6c80b86e919.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 9,
                    name: "Ember Brew Latte",
                    price: 180,
                    image: "https://i.pinimg.com/736x/f1/b5/26/f1b52667ef7e77f5b8a202df7698b00d.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                },
                {
                    id: 10,
                    name: "Chilled Forest Berry Fizz",
                    price: 160,
                    image: "https://i.pinimg.com/736x/c7/62/f9/c762f968399b0c46c584dc6d6c083528.jpg",
                    addedBy: "superadmin",
                    dateAdded: new Date().toISOString()
                }
            ];
            
            localStorage.setItem('products', JSON.stringify(products));
        }
        
        // Render products in the menu
        renderProducts(products);
    }
    
    function renderProducts(products) {
        const menuItemsContainer = document.querySelector('.menu-items');
        menuItemsContainer.innerHTML = '';
        
        products.forEach(product => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="item-image" />
                <div class="item-details">
                    <div class="item-name">${product.name}</div>
                    <div class="item-price">₱${product.price}</div>
                    <input type="number" placeholder="Qty" class="quantity-input" min="1" value="1" />
                    <div class="button-container">
                        <button class="add-btn" data-name="${product.name}" data-price="${product.price}">
                            Add to order
                        </button>
                    </div>
                </div>
            `;
            
            menuItemsContainer.appendChild(menuItem);
        });
        
        // Add event listeners to the new buttons - ONLY ONCE
        const addButtons = document.querySelectorAll(".add-btn");
        addButtons.forEach((button) => {
            button.addEventListener("click", function () {
                const name = this.getAttribute("data-name");
                const price = parseFloat(this.getAttribute("data-price"));
                const quantityInput = this.parentElement.previousElementSibling;
                const quantity = parseInt(quantityInput.value);
                
                if (quantity > 0) {
                    // Update or add to order items
                    if (orderItems[name]) {
                        orderItems[name].quantity += quantity;
                    } else {
                        orderItems[name] = {
                            price: price,
                            quantity: quantity,
                        };
                    }
                    
                    // Reset quantity input to 1
                    quantityInput.value = 1;
                    
                    // Update the UI
                    updateOrderUI();
                }
            });
        });
    }
});