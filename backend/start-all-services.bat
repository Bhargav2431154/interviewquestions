@echo off
echo Starting E-Store Microservices...

echo Starting Eureka Server...
start "Eureka Server" cmd /k "cd eureka-server && mvn spring-boot:run"

timeout /t 30

echo Starting API Gateway...
start "API Gateway" cmd /k "cd api-gateway && mvn spring-boot:run"

timeout /t 10

echo Starting User Service...
start "User Service" cmd /k "cd user-service && mvn spring-boot:run"

echo Starting Product Service...
start "Product Service" cmd /k "cd product-service && mvn spring-boot:run"

echo Starting Cart Service...
start "Cart Service" cmd /k "cd cart-service && mvn spring-boot:run"

echo Starting Order Service...
start "Order Service" cmd /k "cd order-service && mvn spring-boot:run"

echo Starting Payment Service...
start "Payment Service" cmd /k "cd payment-service && mvn spring-boot:run"

echo Starting Admin Service...
start "Admin Service" cmd /k "cd admin-service && mvn spring-boot:run"

echo All services are starting...
echo Eureka Dashboard: http://localhost:8761
echo API Gateway: http://localhost:9091
pause