#!/bin/bash
# Setup script for system startup services
# Run with: sudo bash /home/chad/.openclaw/workspace/setup-startup.sh

set -e

echo "=== Setting up PM2 startup for Node.js services ==="
sudo env PATH=$PATH:/home/chad/.npm-global/bin:/usr/bin /home/chad/.npm-global/bin/pm2 startup systemd -u chad --hp /home/chad

echo ""
echo "=== Creating OpenClaw Gateway systemd service ==="
cat > /etc/systemd/system/openclaw.service << 'EOF'
[Unit]
Description=OpenClaw Gateway
After=network.target ollama.service
Wants=ollama.service

[Service]
Type=simple
User=chad
Group=chad
WorkingDirectory=/home/chad/.openclaw
Environment=PATH=/home/chad/.npm-global/bin:/usr/local/bin:/usr/bin:/bin
Environment=NODE_ENV=production
ExecStart=/home/chad/.npm-global/bin/openclaw gateway start --foreground
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

echo ""
echo "=== Creating Ollama systemd service (if needed) ==="
if [ ! -f /etc/systemd/system/ollama.service ]; then
cat > /etc/systemd/system/ollama.service << 'EOF'
[Unit]
Description=Ollama Local LLM Server
After=network.target

[Service]
Type=simple
User=chad
Group=chad
ExecStart=/usr/local/bin/ollama serve
Restart=always
RestartSec=10
Environment=OLLAMA_HOST=0.0.0.0

[Install]
WantedBy=multi-user.target
EOF
echo "Created ollama.service"
else
echo "Ollama service already exists"
fi

echo ""
echo "=== Enabling services ==="
systemctl daemon-reload
systemctl enable openclaw.service
systemctl enable ollama.service
systemctl enable pm2-chad.service 2>/dev/null || true

echo ""
echo "=== Starting services ==="
systemctl start ollama.service
systemctl start openclaw.service

echo ""
echo "=== Status ==="
systemctl status openclaw.service --no-pager || true
systemctl status ollama.service --no-pager || true
pm2 list

echo ""
echo "✅ All services configured for startup!"
echo ""
echo "Services:"
echo "  - OpenClaw Gateway (systemd: openclaw.service)"
echo "  - Ollama LLM Server (systemd: ollama.service)"
echo "  - Nutrition Tracker (PM2: nutrition-server) - http://192.168.1.253:3001"
echo "  - Kanban Board (PM2: kanban-server) - http://192.168.1.253:3000"
echo "  - AI Bootcamp (PM2: bootcamp-server) - http://192.168.1.253:3002"
