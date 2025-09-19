-- E-Store Database Initialization Script
-- Run this script in MySQL to create databases if they don't exist

CREATE DATABASE IF NOT EXISTS estore_users;
CREATE DATABASE IF NOT EXISTS estore_products;
CREATE DATABASE IF NOT EXISTS estore_cart;
CREATE DATABASE IF NOT EXISTS estore_orders;
CREATE DATABASE IF NOT EXISTS estore_payments;
CREATE DATABASE IF NOT EXISTS estore_admin;

-- Grant permissions to root user (if needed)
GRANT ALL PRIVILEGES ON estore_users.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_products.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_cart.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_orders.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_payments.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_admin.* TO 'root'@'localhost';

FLUSH PRIVILEGES;

-- Verify databases
SHOW DATABASES LIKE 'estore_%';