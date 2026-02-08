# Stop Kanban Server Script
# PowerShell version

Write-Host ""
Write-Host "========================================" -ForegroundColor Red
Write-Host "   STOPPING KANBAN SERVER" -ForegroundColor Red
Write-Host "========================================" -ForegroundColor Red
Write-Host ""

# Find and kill Node.js processes running the server
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Host "Found $($nodeProcesses.Count) Node.js process(es)" -ForegroundColor Yellow
    Write-Host "Stopping server..." -ForegroundColor Yellow

    Stop-Process -Name node -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1

    Write-Host "✅ Server stopped successfully!" -ForegroundColor Green
} else {
    Write-Host "⚠️  No Node.js server processes found" -ForegroundColor Yellow
}

Write-Host ""
pause
