@echo off
echo Testing Product Service APIs...
echo.

echo Testing Product Service Health...
curl -X GET http://localhost:8082/api/products/health
echo.
echo.

echo Testing Get All Products...
curl -X GET http://localhost:8082/api/products
echo.
echo.

echo Testing Get Products by Collection - New Arrivals...
curl -X GET http://localhost:8082/api/products/collection/New%20Arrivals
echo.
echo.

echo Testing Get Products by Collection - Deal of the Day...
curl -X GET http://localhost:8082/api/products/collection/Deal%20of%20the%20Day
echo.
echo.

echo Testing Get Products by Collection - Sale...
curl -X GET http://localhost:8082/api/products/collection/Sale
echo.
echo.

echo Testing Get Products by Type - Shirts...
curl -X GET http://localhost:8082/api/products/type/Shirts
echo.
echo.

echo Testing Get Products by Type - T-Shirts...
curl -X GET http://localhost:8082/api/products/type/T-Shirts
echo.
echo.

echo Testing Get Product by ID...
curl -X GET http://localhost:8082/api/products/1
echo.
echo.

echo Product Service Testing Complete!
pause