@echo off
echo ========================================
echo Starting StudyWise Backend Server
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "server.js" (
    echo Error: server.js not found!
    echo Please run this script from the studywise-backend directory
    pause
    exit /b 1
)

REM Check if .env exists
if not exist ".env" (
    echo Warning: .env file not found!
    echo.
    echo Please create a .env file with:
    echo   DB_HOST=127.0.0.1
    echo   DB_USER=root
    echo   DB_PASSWORD=your_password
    echo   DB_NAME=studywise
    echo   DB_PORT=3306
    echo   JWT_SECRET=your_secret_key
    echo   JWT_EXPIRES_IN=7d
    echo   PORT=5000
    echo.
    echo Or run: node setup-env.js
    echo.
    pause
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting backend server on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

