@echo off
echo Testing Database Operations for All Services...
echo.

echo === TESTING USER SERVICE DATABASE ===
echo 1. Register new user
curl -X POST http://localhost:8081/api/users/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser1\",\"email\":\"test1@example.com\",\"phone\":\"9876543210\",\"gender\":\"male\",\"password\":\"password123\"}"
echo.

echo 2. Login user
curl -X POST http://localhost:8081/api/users/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser1\",\"password\":\"password123\"}"
echo.

echo 3. Get all users
curl -X GET http://localhost:8081/api/users/all
echo.
echo.

echo === TESTING PRODUCT SERVICE DATABASE ===
echo 4. Get all products
curl -X GET http://localhost:8082/api/products/all
echo.

echo 5. Get products by category
curl -X GET "http://localhost:8082/api/products/category/New Arrivals"
echo.

echo 6. Get product by ID
curl -X GET http://localhost:8082/api/products/1
echo.
echo.

echo === TESTING CART SERVICE DATABASE ===
echo 7. Add product to cart
curl -X POST http://localhost:8083/api/cart/add ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"productId\":\"1\",\"quantity\":2}"
echo.

echo 8. Get user cart
curl -X GET http://localhost:8083/api/cart/user/1
echo.
echo.

echo === TESTING ORDER SERVICE DATABASE ===
echo 9. Create order from cart
curl -X POST http://localhost:8084/api/orders/create ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"customerName\":\"Test User\",\"customerEmail\":\"test1@example.com\",\"customerPhone\":\"9876543210\",\"customerAddress\":\"123 Test Street\"}"
echo.

echo 10. Get user orders
curl -X GET http://localhost:8084/api/orders/user/1
echo.
echo.

echo === TESTING PAYMENT SERVICE DATABASE ===
echo 11. Process payment
curl -X POST http://localhost:8085/api/payments/process ^
  -H "Content-Type: application/json" ^
  -d "{\"orderId\":\"ORD-TEST-001\",\"userId\":1,\"paymentMethod\":\"CREDIT_CARD\",\"amount\":3120.00,\"customerName\":\"Test User\",\"customerEmail\":\"test1@example.com\",\"customerPhone\":\"9876543210\",\"billingAddress\":\"123 Test Street\",\"cardNumber\":\"1234567890123456\",\"expiryDate\":\"12/25\",\"cvv\":\"123\",\"cardHolderName\":\"Test User\"}"
echo.

echo 12. Get user payments
curl -X GET http://localhost:8085/api/payments/user/1
echo.
echo.

echo === TESTING ADMIN SERVICE DATABASE ===
echo 13. Admin login
curl -X POST http://localhost:8086/api/admin/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
echo.

echo 14. Get all orders (admin)
curl -X GET http://localhost:8086/api/admin/orders
echo.

echo 15. Get all customers (admin)
curl -X GET http://localhost:8086/api/admin/customers
echo.
echo.

echo Database Operations Testing Complete!
pause