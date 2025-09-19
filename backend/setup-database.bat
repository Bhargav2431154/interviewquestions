@echo off
echo Setting up E-Store Database with Complete Schema and Data...
echo.

echo Step 1: Creating databases...
mysql -u root -pBhargav@8106479937 < database-init.sql
if %errorlevel% neq 0 (
    echo Error: Failed to create databases
    pause
    exit /b 1
)
echo Databases created successfully!
echo.

echo Step 2: Creating schemas and tables...
mysql -u root -pBhargav@8106479937 < database-schemas.sql
if %errorlevel% neq 0 (
    echo Error: Failed to create schemas
    pause
    exit /b 1
)
echo Schemas created successfully!
echo.

echo Step 3: Creating indexes for performance...
mysql -u root -pBhargav@8106479937 < database-indexes.sql
if %errorlevel% neq 0 (
    echo Error: Failed to create indexes
    pause
    exit /b 1
)
echo Indexes created successfully!
echo.

echo Step 4: Migrating hardcoded data...
mysql -u root -pBhargav@8106479937 < data-migration.sql
if %errorlevel% neq 0 (
    echo Error: Failed to migrate data
    pause
    exit /b 1
)
echo Data migration completed successfully!
echo.

echo Step 5: Setting up transaction configuration...
mysql -u root -pBhargav@8106479937 < database-transaction-config.sql
if %errorlevel% neq 0 (
    echo Error: Failed to configure transactions
    pause
    exit /b 1
)
echo Transaction configuration completed!
echo.

echo ========================================
echo Database Setup Complete!
echo ========================================
echo.
echo Databases created:
echo - estore_users (User Service)
echo - estore_products (Product Service)  
echo - estore_cart (Cart Service)
echo - estore_orders (Order Service)
echo - estore_payments (Payment Service)
echo - estore_admin (Admin Service)
echo.
echo Data migrated:
echo - 3 sample users
echo - 15 sample products
echo - Sample cart data
echo - Sample order data
echo - Sample payment data
echo - Admin user (admin/admin123)
echo.
echo Performance optimizations:
echo - Connection pooling configured
echo - Database indexes created
echo - Transaction isolation set
echo.
echo You can now start the microservices!
pause