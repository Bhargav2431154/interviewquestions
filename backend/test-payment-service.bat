@echo off
echo Testing Payment Service Endpoints...
echo.

echo 1. Health Check
curl -X GET http://localhost:8085/api/payments/health
echo.
echo.

echo 2. Actuator Health
curl -X GET http://localhost:8085/actuator/health
echo.
echo.

echo 3. Process Payment (Credit Card)
curl -X POST http://localhost:8085/api/payments/process ^
  -H "Content-Type: application/json" ^
  -d "{\"orderId\":\"ORD-TEST-001\",\"userId\":1,\"paymentMethod\":\"CREDIT_CARD\",\"amount\":1500.00,\"customerName\":\"John Doe\",\"customerEmail\":\"john@example.com\",\"customerPhone\":\"9876543210\",\"billingAddress\":\"123 Main St\",\"cardNumber\":\"1234567890123456\",\"expiryDate\":\"12/25\",\"cvv\":\"123\",\"cardHolderName\":\"John Doe\"}"
echo.
echo.

echo 4. Process Payment (UPI)
curl -X POST http://localhost:8085/api/payments/process ^
  -H "Content-Type: application/json" ^
  -d "{\"orderId\":\"ORD-TEST-002\",\"userId\":2,\"paymentMethod\":\"UPI\",\"amount\":2500.00,\"customerName\":\"Jane Smith\",\"customerEmail\":\"jane@example.com\",\"customerPhone\":\"9876543211\",\"billingAddress\":\"456 Oak Ave\"}"
echo.
echo.

echo 5. Get All Payments
curl -X GET http://localhost:8085/api/payments/all
echo.
echo.

echo 6. Get Payments by User ID
curl -X GET http://localhost:8085/api/payments/user/1
echo.
echo.

echo 7. Get Payment Stats
curl -X GET http://localhost:8085/api/payments/stats/total-payments
echo.
echo.

curl -X GET http://localhost:8085/api/payments/stats/total-revenue
echo.
echo.

echo Payment Service Testing Complete!
pause