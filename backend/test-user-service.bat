@echo off
echo Testing User Service APIs...
echo.

echo Testing User Service Health...
curl -X GET http://localhost:8081/api/users/health
echo.
echo.

echo Testing User Registration...
curl -X POST http://localhost:8081/api/users/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"phone\":\"1234567890\",\"gender\":\"male\",\"password\":\"testpass\"}"
echo.
echo.

echo Testing User Login with existing user...
curl -X POST http://localhost:8081/api/users/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"kishan123\",\"password\":\"kishan123\"}"
echo.
echo.

echo Testing User Login with new user...
curl -X POST http://localhost:8081/api/users/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"password\":\"testpass\"}"
echo.
echo.

echo Testing invalid login...
curl -X POST http://localhost:8081/api/users/login ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"invalid\",\"password\":\"wrong\"}"
echo.
echo.

echo User Service Testing Complete!
pause