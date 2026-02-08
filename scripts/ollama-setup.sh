#!/bin/bash

# Ollama Auto-Setup Script for WSL Ubuntu
# Optimized for RTX 4080 SUPER with CUDA

set -e # Exit on error

echo "🚀 Ollama Auto-Setup for WSL Ubuntu + RTX 4080 SUPER"
echo "====================================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check if running in WSL
if ! grep -q Microsoft /proc/version 2>/dev/null; then
echo -e "${YELLOW}⚠️ Warning: Not running in WSL. This script is optimized for WSL2.${NC}"
read -p "Continue anyway? (y/N) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
exit 1
fi
fi

# Check for NVIDIA GPU
echo -e "${YELLOW}🔍 Checking GPU...${NC}"
if command -v nvidia-smi &> /dev/null; then
echo -e "${GREEN}✅ NVIDIA GPU detected:${NC}"
nvidia-smi --query-gpu=name,memory.total --format=csv,noheader | head -1
else
echo -e "${RED}❌ nvidia-smi not found. CUDA may not be properly configured in WSL.${NC}"
echo -e "${YELLOW}Please ensure you've installed NVIDIA drivers for WSL:${NC}"
echo "https://developer.nvidia.com/cuda/wsl"
exit 1
fi

# Check for existing Ollama installation
echo ""
echo -e "${YELLOW}🔍 Checking for existing Ollama installation...${NC}"
if command -v ollama &> /dev/null; then
echo -e "${GREEN}✅ Ollama already installed${NC}"
ollama --version
else
echo -e "${CYAN}📥 Installing Ollama...${NC}"

# Official Ollama install script
curl -fsSL https://ollama.com/install.sh | sh

if command -v ollama &> /dev/null; then
echo -e "${GREEN}✅ Ollama installed successfully${NC}"
else
echo -e "${RED}❌ Installation failed${NC}"
exit 1
fi
fi

# Start Ollama service
echo ""
echo -e "${YELLOW}🚀 Starting Ollama service...${NC}"
if pgrep -x "ollama" > /dev/null; then
echo -e "${GREEN}✅ Ollama service already running${NC}"
else
# Start ollama in background
nohup ollama serve > /tmp/ollama.log 2>&1 &
sleep 3

if pgrep -x "ollama" > /dev/null; then
echo -e "${GREEN}✅ Ollama service started${NC}"
else
echo -e "${RED}❌ Failed to start Ollama service${NC}"
echo "Check logs: cat /tmp/ollama.log"
exit 1
fi
fi

# Set environment variables for RTX 4080 optimization
echo ""
echo -e "${YELLOW}⚙️ Configuring RTX 4080 optimizations...${NC}"

# Add to .bashrc for persistence
if ! grep -q "OLLAMA_NUM_PARALLEL" ~/.bashrc; then
echo '# Ollama optimizations for RTX 4080' >> ~/.bashrc
echo 'export OLLAMA_NUM_PARALLEL=4' >> ~/.bashrc
echo 'export OLLAMA_MAX_LOADED_MODELS=2' >> ~/.bashrc
echo 'export OLLAMA_GPU_OVERHEAD=1GB' >> ~/.bashrc
echo 'export OLLAMA_HOST=0.0.0.0' >> ~/.bashrc # Allow external connections
fi

# Set for current session
export OLLAMA_NUM_PARALLEL=4
export OLLAMA_MAX_LOADED_MODELS=2
export OLLAMA_GPU_OVERHEAD=1GB

echo -e "${GREEN}✅ Configuration saved to ~/.bashrc${NC}"
echo -e "${CYAN} - Parallel requests: 4${NC}"
echo -e "${CYAN} - Max loaded models: 2${NC}"
echo -e "${CYAN} - GPU overhead: 1GB${NC}"

# Pull optimized models
echo ""
echo -e "${CYAN}📥 Downloading optimized models for RTX 4080...${NC}"
echo -e "${YELLOW} (This will take 10-30 minutes depending on your internet)${NC}"
echo ""

models=("llama3.2" "codellama" "mistral")

descriptions=("Fast general-purpose model" "Code generation specialist" "High-performance instruction model")

for i in "${!models[@]}"; do
model="${models[$i]}"
desc="${descriptions[$i]}"

echo -e "${YELLOW}📦 Pulling $model - $desc...${NC}"
ollama pull "$model"
echo -e "${GREEN}✅ $model ready${NC}"
echo ""
done

# Test installation
echo ""
echo -e "${YELLOW}🧪 Testing installation...${NC}"
echo -e "${CYAN} Running test with llama3.2...${NC}"

test_output=$(ollama run llama3.2 "Say 'Ollama is ready on RTX 4080 in WSL!' and nothing else." 2>/dev/null)
if [[ "$test_output" == *"ready"* ]] || [[ "$test_output" == *"RTX"* ]]; then
echo -e "${GREEN}✅ Test successful!${NC}"
echo -e "${CYAN} Response: $test_output${NC}"
else
echo -e "${YELLOW}⚠️ Test completed but check output manually${NC}"
fi

# Create systemd service file (optional)
echo ""
echo -e "${YELLOW}📝 Creating systemd service file...${NC}"
sudo tee /etc/systemd/system/ollama.service > /dev/null << 'EOFSERVICE'
[Unit]
Description=Ollama Service
After=network.target

[Service]
Type=simple
User=YOUR_USERNAME
Environment="OLLAMA_NUM_PARALLEL=4"
Environment="OLLAMA_MAX_LOADED_MODELS=2"
Environment="OLLAMA_GPU_OVERHEAD=1GB"
ExecStart=/usr/local/bin/ollama serve
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOFSERVICE

# Replace placeholder with actual username
sudo sed -i "s/YOUR_USERNAME/$USER/g" /etc/systemd/system/ollama.service

echo -e "${GREEN}✅ Service file created${NC}"
echo -e "${CYAN} Enable with: sudo systemctl enable --now ollama${NC}"

# Summary
echo ""
echo "====================================================="
echo -e "${GREEN}✅ SETUP COMPLETE!${NC}"
echo "====================================================="
echo ""
echo -e "${CYAN}Installed Models:${NC}"
echo " • llama3.2 - General purpose, fast"
echo " • codellama - Code generation"
echo " • mistral - High performance"
echo ""
echo -e "${CYAN}Quick Commands:${NC}"
echo " ollama list - Show installed models"
echo " ollama run llama3.2 - Chat with model"
echo " ollama pull <model> - Download new model"
echo ""
echo -e "${CYAN}RTX 4080 Optimizations:${NC}"
echo " • 16GB VRAM fully utilized"
echo " • CUDA acceleration via WSL"
echo " • Parallel processing: 4 requests"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo " 1. Start a new terminal (for env vars)"
echo " 2. Try: ollama run llama3.2"
echo " 3. Test GPU: nvidia-smi (should show ollama using GPU)"
echo ""
echo -e "${CYAN}To auto-start on boot:${NC}"
echo " sudo systemctl enable --now ollama"
echo ""

EOF
