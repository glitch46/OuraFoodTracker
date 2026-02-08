@echo off
echo ========================================
echo   STARTING KANBAN SERVER
echo ========================================
echo.

cd /d "%~dp0kanban-server"
start "Kanban Server" cmd /k npm start

timeout /t 3 /nobreak >nul

echo.
echo Opening Kanban Dashboard in browser...
echo.

start "" "file:///%~dp0kanban-dashboard.html"

echo.
echo ========================================
echo   KANBAN SYSTEM STARTED
echo ========================================
echo.
echo Server: http://localhost:3000
echo Dashboard: kanban-dashboard.html
echo.
echo To stop the server, close the "Kanban Server" window
echo or use stop-kanban.bat
echo.
echo Press any key to exit this launcher...
pause >nul
