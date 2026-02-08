@echo off
echo ========================================
echo   STOPPING KANBAN SERVER
echo ========================================
echo.

taskkill /FI "WINDOWTITLE eq Kanban Server*" /F

echo.
echo Kanban server stopped.
echo.
pause
