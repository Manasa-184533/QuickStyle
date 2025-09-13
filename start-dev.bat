@echo off
echo 🚀 Starting QuickStyle Development Servers...

echo 📡 Starting Backend API Server on port 3001...
start "Backend Server" cmd /k "cd backend && set PORT=3001 && npm run dev"

timeout /t 3 /nobreak >nul

echo 🌐 Starting Frontend Next.js Server on port 3000...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ Both servers are starting up!
echo 🌐 Frontend: http://localhost:3000
echo 📡 Backend:  http://localhost:3001
echo.
pause
