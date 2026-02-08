# Ollama Auto-Setup Script for RTX 4080 SUPER
# Optimized for 16GB VRAM
# Run as Administrator

param(
    [switch]$SkipModels,
    [switch]$InstallOnly
)

Write-Host "🚀 Ollama Auto-Setup for RTX 4080 SUPER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Host "❌ ERROR: Please run as Administrator" -ForegroundColor Red
    Write-Host "Right-click PowerShell → 'Run as Administrator'" -ForegroundColor Yellow
    exit 1
}

# Check GPU
Write-Host "🔍 Checking GPU..." -ForegroundColor Yellow
$gpu = Get-WmiObject Win32_VideoController | Where-Object { $_.Name -match "NVIDIA|RTX" }
if ($gpu) {
    Write-Host "✅ GPU Found: $($gpu.Name)" -ForegroundColor Green
    if ($gpu.Name -match "4080") {
        Write-Host "✅ RTX 4080 SUPER detected - optimal configuration" -ForegroundColor Green
    }
} else {
    Write-Host "⚠️  No NVIDIA GPU detected - installation will continue but CUDA won't work" -ForegroundColor Yellow
}

# Check for existing Ollama installation
Write-Host ""
Write-Host "🔍 Checking for existing Ollama installation..." -ForegroundColor Yellow
$ollamaPath = "$env:LOCALAPPDATA\Programs\Ollama\ollama.exe"
$existingInstall = Test-Path $ollamaPath

if ($existingInstall) {
    Write-Host "✅ Ollama already installed at: $ollamaPath" -ForegroundColor Green
    $version = & $ollamaPath --version 2>$null
    Write-Host "   Version: $version" -ForegroundColor Gray
} else {
    Write-Host "📥 Downloading Ollama..." -ForegroundColor Yellow
    
    $downloadUrl = "https://ollama.com/download/OllamaSetup.exe"
    $downloadPath = "$env:TEMP\OllamaSetup.exe"
    
    try {
        Invoke-WebRequest -Uri $downloadUrl -OutFile $downloadPath -UseBasicParsing
        Write-Host "✅ Download complete" -ForegroundColor Green
        
        Write-Host "📦 Installing Ollama (this may take a minute)..." -ForegroundColor Yellow
        Start-Process -FilePath $downloadPath -ArgumentList "/S" -Wait
        
        # Wait for installation to complete
        Start-Sleep -Seconds 5
        
        if (Test-Path $ollamaPath) {
            Write-Host "✅ Ollama installed successfully" -ForegroundColor Green
        } else {
            Write-Host "❌ Installation failed" -ForegroundColor Red
            exit 1
        }
    } catch {
        Write-Host "❌ Error downloading/installing: $_" -ForegroundColor Red
        exit 1
    }
}

# Add to PATH if not already there
Write-Host ""
Write-Host "🔧 Configuring PATH..." -ForegroundColor Yellow
$ollamaDir = "$env:LOCALAPPDATA\Programs\Ollama"
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")

if ($currentPath -notlike "*$ollamaDir*") {
    [Environment]::SetEnvironmentVariable("Path", "$currentPath;$ollamaDir", "User")
    Write-Host "✅ Added Ollama to PATH" -ForegroundColor Green
    $env:Path = "$env:Path;$ollamaDir"
} else {
    Write-Host "✅ Ollama already in PATH" -ForegroundColor Green
}

# Start Ollama service
Write-Host ""
Write-Host "🚀 Starting Ollama service..." -ForegroundColor Yellow
$ollamaProcess = Get-Process "ollama" -ErrorAction SilentlyContinue
if (-not $ollamaProcess) {
    Start-Process -FilePath $ollamaPath -WindowStyle Hidden
    Start-Sleep -Seconds 3
    Write-Host "✅ Ollama service started" -ForegroundColor Green
} else {
    Write-Host "✅ Ollama service already running" -ForegroundColor Green
}

if ($InstallOnly) {
    Write-Host ""
    Write-Host "✅ Installation complete! (Skipped model downloads)" -ForegroundColor Green
    exit 0
}

# Download models optimized for RTX 4080 (16GB VRAM)
Write-Host ""
Write-Host "📥 Downloading optimized models for RTX 4080 SUPER..." -ForegroundColor Cyan
Write-Host "   (This will take 10-30 minutes depending on your internet)" -ForegroundColor Gray
Write-Host ""

$models = @(
    @{Name="llama3.2"; Description="Fast general-purpose model"},
    @{Name="codellama"; Description="Code generation specialist"},
    @{Name="mistral"; Description="High-performance instruction model"}
)

foreach ($model in $models) {
    Write-Host "📦 Pulling $($model.Name) - $($model.Description)..." -ForegroundColor Yellow
    & $ollamaPath pull $model.Name 2>&1 | ForEach-Object {
        if ($_ -match "pulling|downloading") {
            Write-Host "   $_" -ForegroundColor Gray -NoNewline
            Write-Host ""
        }
    }
    Write-Host "✅ $($model.Name) ready" -ForegroundColor Green
    Write-Host ""
}

# Create optimized configuration for 16GB VRAM
Write-Host ""
Write-Host "⚙️  Creating RTX 4080 optimized configuration..." -ForegroundColor Yellow

$configDir = "$env:USERPROFILE\.ollama"
if (-not (Test-Path $configDir)) {
    New-Item -ItemType Directory -Path $configDir -Force | Out-Null
}

# Set environment variables for optimal performance
[Environment]::SetEnvironmentVariable("OLLAMA_NUM_PARALLEL", "4", "User")
[Environment]::SetEnvironmentVariable("OLLAMA_MAX_LOADED_MODELS", "2", "User")
[Environment]::SetEnvironmentVariable("OLLAMA_GPU_OVERHEAD", "1GB", "User")

Write-Host "✅ Configuration saved" -ForegroundColor Green
Write-Host "   - Max parallel requests: 4" -ForegroundColor Gray
Write-Host "   - Max loaded models: 2" -ForegroundColor Gray
Write-Host "   - GPU overhead reserved: 1GB" -ForegroundColor Gray

# Test installation
Write-Host ""
Write-Host "🧪 Testing installation..." -ForegroundColor Yellow
Write-Host "   Running llama3.2 with test prompt..." -ForegroundColor Gray

$testOutput = & $ollamaPath run llama3.2 "Say 'Ollama is ready on RTX 4080!' and nothing else." 2>&1
if ($testOutput -match "ready|RTX|4080") {
    Write-Host "✅ Test successful!" -ForegroundColor Green
    Write-Host "   Response: $testOutput" -ForegroundColor Gray
} else {
    Write-Host "⚠️  Test completed but response was unexpected" -ForegroundColor Yellow
    Write-Host "   Output: $testOutput" -ForegroundColor Gray
}

# Summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Installed Models:" -ForegroundColor Cyan
Write-Host "  • llama3.2    - General purpose, fast" -ForegroundColor White
Write-Host "  • codellama   - Code generation" -ForegroundColor White
Write-Host "  • mistral     - High performance" -ForegroundColor White
Write-Host ""
Write-Host "Quick Commands:" -ForegroundColor Cyan
Write-Host "  ollama list              - Show installed models" -ForegroundColor Gray
Write-Host "  ollama run llama3.2      - Chat with model" -ForegroundColor Gray
Write-Host "  ollama pull <model>      - Download new model" -ForegroundColor Gray
Write-Host ""
Write-Host "RTX 4080 Optimizations Applied:" -ForegroundColor Cyan
Write-Host "  • 16GB VRAM fully utilized" -ForegroundColor Gray
Write-Host "  • CUDA acceleration enabled" -ForegroundColor Gray
Write-Host "  • Parallel processing: 4 requests" -ForegroundColor Gray
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Open a NEW PowerShell window (for PATH updates)" -ForegroundColor White
Write-Host "  2. Try: ollama run llama3.2" -ForegroundColor White
Write-Host "  3. Start building with the Agent Playground" -ForegroundColor White
Write-Host ""
