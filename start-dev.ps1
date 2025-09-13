# QuickStyle Development Startup Script
# Starts both backend and frontend servers with correct ports

Write-Host "🚀 Starting QuickStyle Development Servers..." -ForegroundColor Green

# Start Backend on port 3001
Write-Host "📡 Starting Backend API Server on port 3001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; `$env:PORT=3001; npm run dev"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend on port 3000
Write-Host "🌐 Starting Frontend Next.js Server on port 3000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting up!" -ForegroundColor Green
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "📡 Backend:  http://localhost:3001" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
