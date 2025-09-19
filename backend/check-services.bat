@echo off
echo E-Store Microservices Status Check
echo ===================================
echo.

echo Checking Eureka Server (8761)...
netstat -an | find "8761" >nul
if %errorlevel%==0 (
    echo [✓] Eureka Server - RUNNING
) else (
    echo [✗] Eureka Server - NOT RUNNING
)

echo Checking API Gateway (8080)...
netstat -an | find "8080" >nul
if %errorlevel%==0 (
    echo [✓] API Gateway - RUNNING
) else (
    echo [✗] API Gateway - NOT RUNNING
)

echo Checking User Service (8081)...
netstat -an | find "8081" >nul
if %errorlevel%==0 (
    echo [✓] User Service - RUNNING
) else (
    echo [✗] User Service - NOT RUNNING
)

echo Checking Product Service (8082)...
netstat -an | find "8082" >nul
if %errorlevel%==0 (
    echo [✓] Product Service - RUNNING
) else (
    echo [✗] Product Service - NOT RUNNING
)

echo Checking Cart Service (8083)...
netstat -an | find "8083" >nul
if %errorlevel%==0 (
    echo [✓] Cart Service - RUNNING
) else (
    echo [✗] Cart Service - NOT RUNNING
)

echo Checking Order Service (8084)...
netstat -an | find "8084" >nul
if %errorlevel%==0 (
    echo [✓] Order Service - RUNNING
) else (
    echo [✗] Order Service - NOT RUNNING
)

echo Checking Payment Service (8085)...
netstat -an | find "8085" >nul
if %errorlevel%==0 (
    echo [✓] Payment Service - RUNNING
) else (
    echo [✗] Payment Service - NOT RUNNING
)

echo Checking Admin Service (8086)...
netstat -an | find "8086" >nul
if %errorlevel%==0 (
    echo [✓] Admin Service - RUNNING
) else (
    echo [✗] Admin Service - NOT RUNNING
)

echo.
echo Quick Access URLs:
echo Eureka Dashboard: http://localhost:8761
echo API Gateway: http://localhost:8080
echo.
pause