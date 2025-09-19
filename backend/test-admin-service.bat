@echo off
echo Testing Admin Service...
echo.

echo 1. Testing Admin Auth Health
curl -X GET http://localhost:8086/api/admin/auth/health
echo.
echo.

echo 2. Testing Actuator Health
curl -X GET http://localhost:8086/actuator/health
echo.
echo.

echo 3. Testing Admin Login
curl -X POST http://localhost:8086/api/admin/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\": \"admin\", \"password\": \"admin123\"}"
echo.
echo.

echo 4. Testing Get Admin Profile
curl -X GET http://localhost:8086/api/admin/auth/profile/admin
echo.
echo.

echo 5. Testing Get All Products (Admin)
curl -X GET http://localhost:8086/api/admin/products/all
echo.
echo.

echo 6. Testing Get All Orders (Admin)
curl -X GET http://localhost:8086/api/admin/orders/all
echo.
echo.

echo 7. Testing Update Product Category
curl -X PUT http://localhost:8086/api/admin/products/update-category ^
  -H "Content-Type: application/json" ^
  -d "{\"productId\": \"shirt-001\", \"category\": \"Deal of the Day\"}"
echo.
echo.

echo Admin Service tests completed!
pause