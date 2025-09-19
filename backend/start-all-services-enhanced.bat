@echo off
echo Starting E-Store Microservices with Enhanced Configuration...
echo.

echo Starting Eureka Server...
cd eureka-server
start "Eureka Server" mvn spring-boot:run
cd ..
echo Waiting for Eureka Server to start...
timeout /t 30 /nobreak

echo Starting API Gateway...
cd api-gateway
start "API Gateway" mvn spring-boot:run
cd ..
echo Waiting for API Gateway to start...
timeout /t 20 /nobreak

echo Starting User Service...
cd user-service
start "User Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo Starting Product Service...
cd product-service
start "Product Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo Starting Cart Service...
cd cart-service
start "Cart Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo Starting Order Service...
cd order-service
start "Order Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo Starting Payment Service...
cd payment-service
start "Payment Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo Starting Admin Service...
cd admin-service
start "Admin Service" mvn spring-boot:run
cd ..
timeout /t 10 /nobreak

echo.
echo All services are starting up...
echo.
echo Service URLs:
echo - Eureka Server: http://localhost:8761
echo - API Gateway: http://localhost:8080
echo - User Service: http://localhost:8081
echo - Product Service: http://localhost:8082
echo - Cart Service: http://localhost:8083
echo - Order Service: http://localhost:8084
echo - Payment Service: http://localhost:8085
echo - Admin Service: http://localhost:8086
echo.
echo Gateway Routes:
echo - Users: http://localhost:8080/api/users/**
echo - Products: http://localhost:8080/api/products/**
echo - Cart: http://localhost:8080/api/cart/**
echo - Orders: http://localhost:8080/api/orders/**
echo - Payments: http://localhost:8080/api/payments/**
echo - Admin: http://localhost:8080/api/admin/**
echo.
echo Wait 2-3 minutes for all services to fully start and register with Eureka
echo Then run test-service-integration.bat to test the complete flow
pause