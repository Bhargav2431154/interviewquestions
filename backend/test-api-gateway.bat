@echo off
echo Testing API Gateway Endpoints...
echo.

echo 1. Gateway Health Check
curl -X GET http://localhost:8080/gateway/health
echo.
echo.

echo 2. Registered Services
curl -X GET http://localhost:8080/gateway/services
echo.
echo.

echo 3. Gateway Routes
curl -X GET http://localhost:8080/gateway/routes
echo.
echo.

echo 4. Gateway Stats
curl -X GET http://localhost:8080/gateway/stats
echo.
echo.

echo 5. Actuator Health
curl -X GET http://localhost:8080/actuator/health
echo.
echo.

echo 6. Test User Service through Gateway
curl -X GET http://localhost:8080/api/users/health
echo.
echo.

echo 7. Test Product Service through Gateway
curl -X GET http://localhost:8080/api/products/health
echo.
echo.

echo 8. Test Cart Service through Gateway
curl -X GET http://localhost:8080/api/cart/health
echo.
echo.

echo 9. Test Order Service through Gateway
curl -X GET http://localhost:8080/api/orders/health
echo.
echo.

echo 10. Test Payment Service through Gateway
curl -X GET http://localhost:8080/api/payments/health
echo.
echo.

echo 11. Test Admin Service through Gateway
curl -X GET http://localhost:8080/api/admin/health
echo.
echo.

echo API Gateway Testing Complete!
pause