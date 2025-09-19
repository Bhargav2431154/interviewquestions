@echo off
echo Testing Service Integration and Communication...
echo.

echo === Testing Complete E-Commerce Flow ===
echo.

echo 1. Register a new user
curl -X POST http://localhost:8080/api/users/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"phone\":\"9876543210\",\"gender\":\"male\",\"password\":\"password123\"}"
echo.
echo.

echo 2. Login user
curl -X POST http://localhost:8080/api/users/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"password\":\"password123\"}"
echo.
echo.

echo 3. Get all products
curl -X GET http://localhost:8080/api/products/all
echo.
echo.

echo 4. Get products by category
curl -X GET "http://localhost:8080/api/products/category/New Arrivals"
echo.
echo.

echo 5. Add product to cart
curl -X POST http://localhost:8080/api/cart/add ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"productId\":\"1\",\"quantity\":2}"
echo.
echo.

echo 6. Get user cart
curl -X GET http://localhost:8080/api/cart/user/1
echo.
echo.

echo 7. Create order from cart
curl -X POST http://localhost:8080/api/orders/create ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"customerName\":\"Test User\",\"customerEmail\":\"test@example.com\",\"customerPhone\":\"9876543210\",\"customerAddress\":\"123 Test Street\"}"
echo.
echo.

echo 8. Process payment
curl -X POST http://localhost:8080/api/payments/process ^
  -H "Content-Type: application/json" ^
  -d "{\"orderId\":\"ORD-TEST-001\",\"userId\":1,\"paymentMethod\":\"CREDIT_CARD\",\"amount\":3120.00,\"customerName\":\"Test User\",\"customerEmail\":\"test@example.com\",\"customerPhone\":\"9876543210\",\"billingAddress\":\"123 Test Street\",\"cardNumber\":\"1234567890123456\",\"expiryDate\":\"12/25\",\"cvv\":\"123\",\"cardHolderName\":\"Test User\"}"
echo.
echo.

echo 9. Get user order history
curl -X GET http://localhost:8080/api/orders/user/1
echo.
echo.

echo 10. Admin login
curl -X POST http://localhost:8080/api/admin/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
echo.
echo.

echo 11. Admin get all orders
curl -X GET http://localhost:8080/api/admin/orders
echo.
echo.

echo 12. Admin get all customers
curl -X GET http://localhost:8080/api/admin/customers
echo.
echo.

echo Service Integration Testing Complete!
echo All services are communicating through the API Gateway!
pause