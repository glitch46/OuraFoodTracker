# Interactive Kanban Board Startup Script
# PowerShell version

Write-Host ""
Write-Host "╔═══════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                           ║" -ForegroundColor Cyan
Write-Host "║   🎯 KANBAN BOARD LAUNCHER                ║" -ForegroundColor Cyan
Write-Host "║                                           ║" -ForegroundColor Cyan
Write-Host "╚═══════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check if server is already running
Write-Host "[1/3] Checking server status..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get -TimeoutSec 2 -ErrorAction Stop
    Write-Host "✅ Server is already running!" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Server not running. Starting now..." -ForegroundColor Yellow
    Write-Host ""

    # Start server in new window
    $serverPath = Join-Path $PSScriptRoot "kanban-server"
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$serverPath'; Write-Host 'KANBAN SERVER' -ForegroundColor Cyan; npm start" -WindowStyle Normal

    Write-Host "[2/3] Waiting for server to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 4

    # Verify server started
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get -TimeoutSec 2
        Write-Host "✅ Server started successfully!" -ForegroundColor Green
    } catch {
        Write-Host "❌ Server failed to start!" -ForegroundColor Red
        Write-Host "Please check the server window for errors" -ForegroundColor Yellow
        pause
        exit 1
    }
}

Write-Host ""
Write-Host "[3/3] Opening dashboard..." -ForegroundColor Yellow
$dashboardPath = Join-Path $PSScriptRoot "kanban-dashboard.html"
Start-Process $dashboardPath

Write-Host ""
Write-Host "╔═══════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                                           ║" -ForegroundColor Green
Write-Host "║   ✅ KANBAN BOARD IS READY!               ║" -ForegroundColor Green
Write-Host "║                                           ║" -ForegroundColor Green
Write-Host "╚═══════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "Server:    http://localhost:3000" -ForegroundColor Cyan
Write-Host "Dashboard: Opened in your browser" -ForegroundColor Cyan
Write-Host ""
Write-Host "To stop the server:" -ForegroundColor Yellow
Write-Host "  - Close the 'KANBAN SERVER' PowerShell window" -ForegroundColor Yellow
Write-Host "  - Or run: .\stop-kanban.ps1" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to close this launcher..."
$null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
