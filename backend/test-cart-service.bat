@echo off
echo Testing Cart Service APIs...
echo.

echo Testing Cart Service Health...
curl -X GET http://localhost:8083/api/cart/health
echo.
echo.

echo Testing Add to Cart...
curl -X POST http://localhost:8083/api/cart/add ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"productId\":\"1\",\"quantity\":2}"
echo.
echo.

echo Testing Add Another Item to Cart...
curl -X POST http://localhost:8083/api/cart/add ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":1,\"productId\":\"5\",\"quantity\":1}"
echo.
echo.

echo Testing Get User Cart...
curl -X GET http://localhost:8083/api/cart/user/1
echo.
echo.

echo Testing Update Cart Item Quantity...
curl -X PUT "http://localhost:8083/api/cart/user/1/product/1?quantity=3"
echo.
echo.

echo Testing Get Updated Cart...
curl -X GET http://localhost:8083/api/cart/user/1
echo.
echo.

echo Testing Remove Item from Cart...
curl -X DELETE http://localhost:8083/api/cart/user/1/product/5
echo.
echo.

echo Testing Get Cart After Removal...
curl -X GET http://localhost:8083/api/cart/user/1
echo.
echo.

echo Testing Clear Cart...
curl -X DELETE http://localhost:8083/api/cart/user/1/clear
echo.
echo.

echo Testing Empty Cart...
curl -X GET http://localhost:8083/api/cart/user/1
echo.
echo.

echo Cart Service Testing Complete!
pause