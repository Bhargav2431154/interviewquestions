-- E-Store Data Migration Script
-- Migrates all hardcoded data to database

-- =====================================================
-- MIGRATE USER DATA
-- =====================================================
USE estore_users;

INSERT IGNORE INTO users (id, username, email, phone, gender, password) VALUES
(1, 'kishan', 'kishan@gmail.com', '9876543210', 'male', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa'),
(2, 'bhargav', 'bhargav@gmail.com', '9876543210', 'male', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa'),
(3, 'sneha99', 'sneha@example.com', '9988776655', 'female', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa');

-- =====================================================
-- MIGRATE PRODUCT DATA
-- =====================================================
USE estore_products;

INSERT IGNORE INTO products (id, name, price, image_url, rating, collection, type, gender, stock, status) VALUES
('1', 'Oxford Cotton Shirt', 1560.00, 'https://th.bing.com/th/id/OIP.jsDkBquBynGaYPt8GV5TaAHaHa?w=250&h=250&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3', 4.1, 'New Arrivals', 'Shirts', 'Men', 50, 'ACTIVE'),
('2', 'Casual Cotton T-Shirt', 890.00, 'https://th.bing.com/th/id/OIP.Y__aeWa76DoLyrvCcEJVNAHaHa?w=250&h=250&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3', 4.3, 'New Arrivals', 'T-Shirts', 'Men', 75, 'ACTIVE'),
('3', 'Slim Fit Trousers', 1890.00, 'https://th.bing.com/th/id/OIP.vyzk4DhjflnOwai6VM68AwHaJ4?w=202&h=269&c=7&r=0&o=7&cb=thfvnext&dpr=1.5&pid=1.7&rm=3', 4.0, 'New Arrivals', 'Trousers', 'Men', 30, 'ACTIVE'),
('4', 'Leather Watch', 2450.00, 'https://th.bing.com/th/id/OIP.mGo99saA9N-PYHHiJ_gjiQHaHa?w=184&h=184&c=7&r=0&o=7&cb=thfvnext&dpr=1.5&pid=1.7&rm=3', 4.5, 'New Arrivals', 'Accessories', 'Men', 25, 'ACTIVE'),
('5', 'Linen Button-Up Shirt', 1120.00, 'https://th.bing.com/th/id/OIP.Y__aeWa76DoLyrvCcEJVNAHaHa?w=250&h=250&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3', 4.7, 'Deal of the Day', 'Shirts', 'Women', 40, 'ACTIVE'),
('6', 'Vintage Denim Jacket', 2890.00, 'https://th.bing.com/th/id/OIP.DgVRfPR9YoDUVDIaJ_LG8AAAAA?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', 4.2, 'Deal of the Day', 'Shirts', 'Women', 20, 'ACTIVE'),
('7', 'Graphic Print Tee', 790.00, 'https://th.bing.com/th/id/OIP.gPXd1tEKgMiVEnizg9OpIwAAAA?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', 4.0, 'Deal of the Day', 'T-Shirts', 'Women', 60, 'ACTIVE'),
('8', 'High-Waist Trousers', 1690.00, 'https://th.bing.com/th/id/OIP.vyzk4DhjflnOwai6VM68AwHaJ4?w=202&h=269&c=7&r=0&o=7&cb=thfvnext&dpr=1.5&pid=1.7&rm=3', 4.1, 'Deal of the Day', 'Trousers', 'Women', 35, 'ACTIVE'),
('9', 'Casual Denim Shirt', 1590.00, 'https://www.bing.com/th/id/OIP.GZd2gtiBcLNwMudCHksWVgHaJf?w=220&h=283&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3', 3.7, 'Sale', 'Shirts', 'Men', 45, 'ACTIVE'),
('10', 'Silk Scarf', 1450.00, 'https://th.bing.com/th/id/OIP._-pGy0KKwqHZs5GjxzM3CwHaHa?w=250&h=250&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3', 4.4, 'Sale', 'Accessories', 'Women', 15, 'ACTIVE'),
('11', 'Urban Fit Tee', 1760.00, 'https://i5.walmartimages.com/seo/Gildan-Crew-Neck-Cotton-T-Shirt-Men_4ce6f96e-7f3a-4de6-a3b5-a8451b41b7ed.c58ab222c534ef2d99bc88a8577e2167.jpeg?odnHeight=372&odnWidth=372&odnBg=FFFFFF', 3.9, 'Sale', 'T-Shirts', 'Men', 55, 'ACTIVE'),
('12', 'Pleated Trousers', 890.00, 'https://th.bing.com/th/id/OIP.vyzk4DhjflnOwai6VM68AwHaJ4?w=202&h=269&c=7&r=0&o=7&cb=thfvnext&dpr=1.5&pid=1.7&rm=3', 4.1, 'Sale', 'Trousers', 'Women', 40, 'ACTIVE'),
('13', 'Pearl Necklace', 1190.00, 'https://th.bing.com/th/id/OIP.mGo99saA9N-PYHHiJ_gjiQHaHa?w=184&h=184&c=7&r=0&o=7&cb=thfvnext&dpr=1.5&pid=1.7&rm=3', 4.3, 'Sale', 'Accessories', 'Women', 12, 'ACTIVE'),
('14', 'Striped Shirt Dress', 1380.00, 'https://th.bing.com/th/id/OIP.DgVRfPR9YoDUVDIaJ_LG8AAAAA?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', 4.0, 'Sale', 'Shirts', 'Women', 25, 'ACTIVE'),
('15', 'Boho Graphic Tee', 990.00, 'https://th.bing.com/th/id/OIP.Nx_LxjkNhQ7vnrZ3SQ4ZUwHaE8?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3', 4.2, 'Sale', 'T-Shirts', 'Women', 50, 'ACTIVE');

-- =====================================================
-- CREATE SAMPLE CART DATA
-- =====================================================
USE estore_cart;

INSERT IGNORE INTO cart (id, user_id) VALUES
(1, 1),
(2, 2),
(3, 3);

-- =====================================================
-- CREATE SAMPLE ORDER DATA
-- =====================================================
USE estore_orders;

INSERT IGNORE INTO orders (id, user_id, total_amount, customer_name, customer_email, customer_phone, customer_address, status, payment_status) VALUES
('ORD-2024-001', 1, 3120.00, 'Kishan', 'kishan@gmail.com', '9876543210', '123 Main Street, City', 'completed', 'completed'),
('ORD-2024-002', 2, 1780.00, 'Bhargav', 'bhargav@gmail.com', '9876543210', '456 Oak Avenue, City', 'processing', 'completed'),
('ORD-2024-003', 3, 2340.00, 'Sneha', 'sneha@example.com', '9988776655', '789 Pine Road, City', 'pending', 'pending');

INSERT IGNORE INTO order_items (order_id, product_id, product_name, product_price, quantity, subtotal) VALUES
('ORD-2024-001', '1', 'Oxford Cotton Shirt', 1560.00, 2, 3120.00),
('ORD-2024-002', '2', 'Casual Cotton T-Shirt', 890.00, 2, 1780.00),
('ORD-2024-003', '5', 'Linen Button-Up Shirt', 1120.00, 1, 1120.00),
('ORD-2024-003', '7', 'Graphic Print Tee', 790.00, 1, 790.00),
('ORD-2024-003', '10', 'Silk Scarf', 1450.00, 1, 1450.00);

-- =====================================================
-- CREATE SAMPLE PAYMENT DATA
-- =====================================================
USE estore_payments;

INSERT IGNORE INTO payments (order_id, user_id, payment_method, transaction_id, amount, status, payment_date, customer_name, customer_email, customer_phone) VALUES
('ORD-2024-001', 1, 'CREDIT_CARD', 'TXN-2024-001', 3120.00, 'COMPLETED', NOW(), 'Kishan', 'kishan@gmail.com', '9876543210'),
('ORD-2024-002', 2, 'UPI', 'TXN-2024-002', 1780.00, 'COMPLETED', NOW(), 'Bhargav', 'bhargav@gmail.com', '9876543210'),
('ORD-2024-003', 3, 'DEBIT_CARD', 'TXN-2024-003', 2340.00, 'PENDING', NULL, 'Sneha', 'sneha@example.com', '9988776655');

SELECT 'Data migration completed successfully!' as Status;