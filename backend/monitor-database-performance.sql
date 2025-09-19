-- Database Performance Monitoring Queries
-- Run these queries to monitor database performance

-- =====================================================
-- CONNECTION POOL MONITORING
-- =====================================================

-- Show current connections
SELECT 
    SUBSTRING_INDEX(host, ':', 1) as host_name,
    COUNT(*) as connection_count,
    command,
    state
FROM information_schema.processlist 
WHERE db LIKE 'estore_%'
GROUP BY host_name, command, state
ORDER BY connection_count DESC;

-- Show database sizes
SELECT 
    table_schema as 'Database',
    ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) as 'Size (MB)'
FROM information_schema.tables 
WHERE table_schema LIKE 'estore_%'
GROUP BY table_schema
ORDER BY SUM(data_length + index_length) DESC;

-- =====================================================
-- TABLE STATISTICS
-- =====================================================

-- User service statistics
SELECT 'User Service Statistics' as Service;
USE estore_users;
SELECT 
    'users' as table_name,
    COUNT(*) as row_count,
    ROUND(AVG(LENGTH(username)), 2) as avg_username_length
FROM users;

-- Product service statistics  
SELECT 'Product Service Statistics' as Service;
USE estore_products;
SELECT 
    'products' as table_name,
    COUNT(*) as total_products,
    COUNT(DISTINCT collection) as collections,
    COUNT(DISTINCT type) as product_types,
    AVG(price) as avg_price,
    MIN(price) as min_price,
    MAX(price) as max_price
FROM products;

-- Cart service statistics
SELECT 'Cart Service Statistics' as Service;
USE estore_cart;
SELECT 
    'cart' as table_name,
    COUNT(*) as total_carts,
    (SELECT COUNT(*) FROM cart_items) as total_cart_items,
    (SELECT AVG(quantity) FROM cart_items) as avg_quantity_per_item
FROM cart;

-- Order service statistics
SELECT 'Order Service Statistics' as Service;
USE estore_orders;
SELECT 
    'orders' as table_name,
    COUNT(*) as total_orders,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
    COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
    AVG(total_amount) as avg_order_value,
    SUM(total_amount) as total_revenue
FROM orders;

-- Payment service statistics
SELECT 'Payment Service Statistics' as Service;
USE estore_payments;
SELECT 
    'payments' as table_name,
    COUNT(*) as total_payments,
    COUNT(CASE WHEN status = 'COMPLETED' THEN 1 END) as completed_payments,
    COUNT(CASE WHEN status = 'PENDING' THEN 1 END) as pending_payments,
    SUM(CASE WHEN status = 'COMPLETED' THEN amount ELSE 0 END) as total_revenue
FROM payments;

-- =====================================================
-- INDEX USAGE ANALYSIS
-- =====================================================

-- Show index usage for all estore databases
SELECT 
    s.table_schema,
    s.table_name,
    s.index_name,
    s.column_name,
    t.table_rows,
    ROUND(((s.stat_value * t.avg_row_length) / 1024 / 1024), 2) as 'Index Size (MB)'
FROM information_schema.statistics s
JOIN information_schema.tables t ON s.table_schema = t.table_schema AND s.table_name = t.table_name
WHERE s.table_schema LIKE 'estore_%'
ORDER BY s.table_schema, s.table_name, s.seq_in_index;

-- =====================================================
-- PERFORMANCE RECOMMENDATIONS
-- =====================================================

-- Show tables without primary keys (should be empty)
SELECT 
    table_schema,
    table_name
FROM information_schema.tables t
WHERE table_schema LIKE 'estore_%'
AND NOT EXISTS (
    SELECT 1 FROM information_schema.statistics s
    WHERE s.table_schema = t.table_schema
    AND s.table_name = t.table_name
    AND s.index_name = 'PRIMARY'
);

-- Show large tables that might need partitioning
SELECT 
    table_schema,
    table_name,
    table_rows,
    ROUND(((data_length + index_length) / 1024 / 1024), 2) as 'Size (MB)'
FROM information_schema.tables
WHERE table_schema LIKE 'estore_%'
AND table_rows > 10000
ORDER BY table_rows DESC;

SELECT 'Database performance monitoring complete!' as Status;