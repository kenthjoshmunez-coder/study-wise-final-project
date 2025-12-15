# PowerShell script to start StudyWise Backend

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting StudyWise Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "server.js")) {
    Write-Host "Error: server.js not found!" -ForegroundColor Red
    Write-Host "Please run this script from the studywise-backend directory" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please create a .env file with:" -ForegroundColor Yellow
    Write-Host "  DB_HOST=127.0.0.1"
    Write-Host "  DB_USER=root"
    Write-Host "  DB_PASSWORD=your_password"
    Write-Host "  DB_NAME=studywise"
    Write-Host "  DB_PORT=3306"
    Write-Host "  JWT_SECRET=your_secret_key"
    Write-Host "  JWT_EXPIRES_IN=7d"
    Write-Host "  PORT=5000"
    Write-Host ""
    Write-Host "Or run: node setup-env.js" -ForegroundColor Cyan
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y") {
        exit 1
    }
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

Write-Host "Starting backend server on http://localhost:5000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm run dev

