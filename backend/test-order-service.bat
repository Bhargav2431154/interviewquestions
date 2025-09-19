@echo off
echo Testing Order Service...
echo.

echo 1. Testing Order Service Health
curl -X GET http://localhost:8084/api/orders/health
echo.
echo.

echo 2. Testing Actuator Health
curl -X GET http://localhost:8084/actuator/health
echo.
echo.

echo 3. Testing Create Order (Checkout)
curl -X POST http://localhost:8084/api/orders/checkout ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\": 1, \"items\": [{\"productId\": \"shirt-001\", \"productName\": \"Classic White Shirt\", \"price\": 29.99, \"quantity\": 2}, {\"productId\": \"shirt-002\", \"productName\": \"Blue Denim Shirt\", \"price\": 39.99, \"quantity\": 1}]}"
echo.
echo.

echo 4. Testing Get User Order History
curl -X GET http://localhost:8084/api/orders/user/1
echo.
echo.

echo 5. Testing Get All Orders
curl -X GET http://localhost:8084/api/orders/all
echo.
echo.

echo Order Service tests completed!
pause