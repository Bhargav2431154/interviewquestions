@echo off
echo E-Store Microservices Health Monitor
echo ====================================
echo.

:LOOP
cls
echo E-Store Microservices Health Monitor - %date% %time%
echo ====================================
echo.

echo Checking Eureka Server...
curl -s -o nul -w "Eureka Server: %%{http_code}\n" http://localhost:8761/actuator/health

echo Checking API Gateway...
curl -s -o nul -w "API Gateway: %%{http_code}\n" http://localhost:8080/gateway/health

echo Checking User Service...
curl -s -o nul -w "User Service: %%{http_code}\n" http://localhost:8081/api/users/health

echo Checking Product Service...
curl -s -o nul -w "Product Service: %%{http_code}\n" http://localhost:8082/api/products/health

echo Checking Cart Service...
curl -s -o nul -w "Cart Service: %%{http_code}\n" http://localhost:8083/api/cart/health

echo Checking Order Service...
curl -s -o nul -w "Order Service: %%{http_code}\n" http://localhost:8084/api/orders/health

echo Checking Payment Service...
curl -s -o nul -w "Payment Service: %%{http_code}\n" http://localhost:8085/api/payments/health

echo Checking Admin Service...
curl -s -o nul -w "Admin Service: %%{http_code}\n" http://localhost:8086/api/admin/health

echo.
echo Gateway Routes Health:
curl -s -o nul -w "Users via Gateway: %%{http_code}\n" http://localhost:8080/api/users/health
curl -s -o nul -w "Products via Gateway: %%{http_code}\n" http://localhost:8080/api/products/health
curl -s -o nul -w "Cart via Gateway: %%{http_code}\n" http://localhost:8080/api/cart/health
curl -s -o nul -w "Orders via Gateway: %%{http_code}\n" http://localhost:8080/api/orders/health
curl -s -o nul -w "Payments via Gateway: %%{http_code}\n" http://localhost:8080/api/payments/health
curl -s -o nul -w "Admin via Gateway: %%{http_code}\n" http://localhost:8080/api/admin/health

echo.
echo Press Ctrl+C to stop monitoring or wait 30 seconds for next check...
timeout /t 30 /nobreak
goto LOOP