-- Database Indexing for Performance Optimization
-- Creates indexes for frequently queried columns

-- =====================================================
-- USER SERVICE INDEXES
-- =====================================================
USE estore_users;

-- Primary indexes for user lookups
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- =====================================================
-- PRODUCT SERVICE INDEXES
-- =====================================================
USE estore_products;

-- Product search and filtering indexes
CREATE INDEX IF NOT EXISTS idx_products_collection ON products(collection);
CREATE INDEX IF NOT EXISTS idx_products_type ON products(type);
CREATE INDEX IF NOT EXISTS idx_products_gender ON products(gender);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating);

-- Composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_products_collection_type ON products(collection, type);
CREATE INDEX IF NOT EXISTS idx_products_collection_gender ON products(collection, gender);
CREATE INDEX IF NOT EXISTS idx_products_status_collection ON products(status, collection);

-- Full-text search index for product names
CREATE FULLTEXT INDEX IF NOT EXISTS idx_products_name_fulltext ON products(name);

-- =====================================================
-- CART SERVICE INDEXES
-- =====================================================
USE estore_cart;

-- Cart lookup indexes
CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_created_at ON cart(created_at);

-- Cart items indexes
CREATE INDEX IF NOT EXISTS idx_cart_items_cart_id ON cart_items(cart_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_product_id ON cart_items(product_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_added_at ON cart_items(added_at);

-- Composite index for cart item lookups
CREATE INDEX IF NOT EXISTS idx_cart_items_cart_product ON cart_items(cart_id, product_id);

-- =====================================================
-- ORDER SERVICE INDEXES
-- =====================================================
USE estore_orders;

-- Order lookup indexes
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);
CREATE INDEX IF NOT EXISTS idx_orders_order_date ON orders(order_date);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

-- Composite indexes for order queries
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_user_date ON orders(user_id, order_date);
CREATE INDEX IF NOT EXISTS idx_orders_status_date ON orders(status, order_date);

-- Order items indexes
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- =====================================================
-- PAYMENT SERVICE INDEXES
-- =====================================================
USE estore_payments;

-- Payment lookup indexes
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_transaction_id ON payments(transaction_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON payments(payment_date);
CREATE INDEX IF NOT EXISTS idx_payments_created_at ON payments(created_at);

-- Composite indexes for payment queries
CREATE INDEX IF NOT EXISTS idx_payments_user_status ON payments(user_id, status);
CREATE INDEX IF NOT EXISTS idx_payments_status_date ON payments(status, payment_date);
CREATE INDEX IF NOT EXISTS idx_payments_method_status ON payments(payment_method, status);

-- =====================================================
-- ADMIN SERVICE INDEXES
-- =====================================================
USE estore_admin;

-- Admin lookup indexes
CREATE INDEX IF NOT EXISTS idx_admins_username ON admins(username);
CREATE INDEX IF NOT EXISTS idx_admins_role ON admins(role);
CREATE INDEX IF NOT EXISTS idx_admins_created_at ON admins(created_at);

-- =====================================================
-- ANALYZE TABLES FOR OPTIMIZATION
-- =====================================================

-- Analyze tables to update statistics
USE estore_users;
ANALYZE TABLE users;

USE estore_products;
ANALYZE TABLE products;

USE estore_cart;
ANALYZE TABLE cart, cart_items;

USE estore_orders;
ANALYZE TABLE orders, order_items;

USE estore_payments;
ANALYZE TABLE payments;

USE estore_admin;
ANALYZE TABLE admins;

SELECT 'Database indexing completed successfully!' as Status;