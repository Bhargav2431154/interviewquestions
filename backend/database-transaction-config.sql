-- Database Transaction Configuration for E-Store Microservices
-- This script ensures proper transaction isolation and consistency across services

-- Set transaction isolation level for all databases
SET GLOBAL transaction_isolation = 'READ-COMMITTED';

-- Configure connection timeouts
SET GLOBAL wait_timeout = 600;
SET GLOBAL interactive_timeout = 600;

-- Configure InnoDB settings for better transaction handling
SET GLOBAL innodb_lock_wait_timeout = 120;
SET GLOBAL innodb_rollback_on_timeout = ON;

-- Create databases if they don't exist
CREATE DATABASE IF NOT EXISTS estore_users;
CREATE DATABASE IF NOT EXISTS estore_products;
CREATE DATABASE IF NOT EXISTS estore_cart;
CREATE DATABASE IF NOT EXISTS estore_orders;
CREATE DATABASE IF NOT EXISTS estore_payments;
CREATE DATABASE IF NOT EXISTS estore_admin;

-- Grant permissions for microservices
GRANT ALL PRIVILEGES ON estore_users.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_products.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_cart.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_orders.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_payments.* TO 'root'@'localhost';
GRANT ALL PRIVILEGES ON estore_admin.* TO 'root'@'localhost';

FLUSH PRIVILEGES;

-- Create indexes for better performance across services
USE estore_users;
CREATE INDEX IF NOT EXISTS idx_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_email ON users(email);

USE estore_products;
CREATE INDEX IF NOT EXISTS idx_product_collection ON products(collection);
CREATE INDEX IF NOT EXISTS idx_product_type ON products(type);
CREATE INDEX IF NOT EXISTS idx_product_status ON products(status);

USE estore_cart;
CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_cart_id ON cart_items(cart_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_product_id ON cart_items(product_id);

USE estore_orders;
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(order_date);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

USE estore_payments;
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_transaction_id ON payments(transaction_id);

-- Show configuration
SELECT 'Database Transaction Configuration Complete' as Status;