@echo off
echo Testing E-Store Microservices Health and Monitoring...
echo.

echo Testing Eureka Server Health...
curl -s http://localhost:8761/actuator/health
echo.
echo.

echo Testing API Gateway Health...
curl -s http://localhost:8080/actuator/health
echo.
echo.

echo Testing User Service Health...
curl -s http://localhost:8081/actuator/health
echo.
echo.

echo Testing Product Service Health...
curl -s http://localhost:8082/actuator/health
echo.
echo.

echo Testing Cart Service Health...
curl -s http://localhost:8083/actuator/health
echo.
echo.

echo Testing Order Service Health...
curl -s http://localhost:8084/actuator/health
echo.
echo.

echo Testing Payment Service Health...
curl -s http://localhost:8085/actuator/health
echo.
echo.

echo Testing Admin Service Health...
curl -s http://localhost:8086/actuator/health
echo.
echo.

echo Service Discovery Test - Registered Services:
curl -s http://localhost:8761/eureka/apps
echo.
echo.

echo Monitoring URLs:
echo Eureka Dashboard: http://localhost:8761
echo API Gateway Health: http://localhost:8080/actuator/health
echo Gateway Routes: http://localhost:8080/actuator/gateway/routes
echo.

pause