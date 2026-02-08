# Voice Message Handler for OpenClaw
# Usage: voice_handler.ps1 -audioFile "path/to/voice.ogg"

param(
    [Parameter(Mandatory=$true)]
    [string]$audioFile
)

# Check if file exists
if (-not (Test-Path $audioFile)) {
    Write-Error "Audio file not found: $audioFile"
    exit 1
}

# Transcribe using OpenAI Whisper API
Write-Host "Transcribing voice message..."

try {
    $transcription = python C:\Users\MainUser\.openclaw\workspace\transcribe_voice_openai.py $audioFile 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Transcription: $transcription"
        
        # Send to Gilfoyle via OpenClaw
        openclaw sessions send telegram:1381232810 "[Voice Message] $transcription"
        
        # Cleanup audio file
        Remove-Item $audioFile -Force
        
        Write-Host "Voice message processed successfully."
    } else {
        Write-Error "Transcription failed: $transcription"
        exit 1
    }
} catch {
    Write-Error "Error processing voice message: $_"
    exit 1
}
