-- Create database
CREATE DATABASE IF NOT EXISTS woodfire_groove;
USE woodfire_groove;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role ENUM('superadmin', 'cashier') NOT NULL,
    status ENUM('active', 'suspended') DEFAULT 'active',
    date_added DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500),
    added_by INT,
    date_added DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (added_by) REFERENCES users(id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total DECIMAL(10, 2) NOT NULL,
    cashier_id INT,
    date_created DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cashier_id) REFERENCES users(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert default superadmin user
INSERT INTO users (username, password, name, role) VALUES 
('superadmin', 'admin123', 'Super Administrator', 'superadmin');

-- Insert sample products
INSERT INTO products (name, price, image_url, added_by) VALUES 
('Hickory-Smoked Ribeye', 750, 'https://i.pinimg.com/1200x/0d/b3/8f/0db38f594fc2e87e4c86044c2e3cb451.jpg', 1),
('Campfire BBQ Burger', 420, 'https://i.pinimg.com/736x/6a/ce/68/6ace685a4a3f7a439c5ef80caa26efae.jpg', 1),
('Grilled Portobello Melt (Vegan)', 320, 'https://i.pinimg.com/1200x/9e/da/fd/9edafd05b7fae1b264472aa65bd4d0ad.jpg', 1),
('Forest Bounty Green Salad', 320, 'https://i.pinimg.com/736x/4b/b8/ba/4bb8ba8aa9a44bb8f1d3b24776c16b1a.jpg', 1),
('Woodfire Chicken Skillet', 460, 'https://i.pinimg.com/736x/11/05/e8/1105e8b148e391090c3f2ed9ee0da08e.jpg', 1),
('Smoked Maple Salmon', 620, 'https://i.pinimg.com/736x/cd/12/7a/cd127aaa5cbad4f33887607bb8fc39b4.jpg', 1),
('Rustic Truffle Fries', 240, 'https://i.pinimg.com/736x/3d/ba/d8/3dbad8081bbbef666915d85523650de0.jpg', 1),
('Campfire S''mores Pie', 290, 'https://i.pinimg.com/1200x/31/3b/8b/313b8b07497f4014e05fe6c80b86e919.jpg', 1),
('Ember Brew Latte', 180, 'https://i.pinimg.com/736x/f1/b5/26/f1b52667ef7e77f5b8a202df7698b00d.jpg', 1),
('Chilled Forest Berry Fizz', 160, 'https://i.pinimg.com/736x/c7/62/f9/c762f968399b0c46c584dc6d6c083528.jpg', 1);