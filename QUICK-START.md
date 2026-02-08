# 🚀 Kanban Board - Quick Start Guide

## ⚡ Fastest Way to Start (PowerShell)

**Right-click `start-kanban.ps1` → Run with PowerShell**

Or from PowerShell:
```powershell
cd C:\Users\MainUser\.openclaw\workspace
.\start-kanban.ps1
```

This will:
- ✅ Check if server is running
- ✅ Start server in new window (if needed)
- ✅ Wait for server to be ready
- ✅ Open dashboard in browser
- ✅ Show you status

---

## 📝 Manual Start (If Scripts Don't Work)

### Step 1: Start the Server
Open PowerShell and run:
```powershell
cd C:\Users\MainUser\.openclaw\workspace\kanban-server
npm start
```

**IMPORTANT:** Leave this window open! The server needs to keep running.

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🎯 KANBAN SERVER RUNNING                                ║
║                                                           ║
║   Port: 3000                                             ║
║   ...                                                     ║
╚═══════════════════════════════════════════════════════════╝
```

### Step 2: Open the Dashboard
Double-click: `kanban-dashboard.html`

Or paste this in your browser:
```
file:///C:/Users/MainUser/.openclaw/workspace/kanban-dashboard.html
```

---

## ✅ How to Know It's Working

1. **Server window stays open** - It should NOT return to prompt
2. **You see the banner** - The box with "KANBAN SERVER RUNNING"
3. **Dashboard loads** - You see 5 tasks (4 Backlog, 1 In Progress)
4. **You can drag tasks** - Grab a task card and move it between columns

---

## 🛑 How to Stop

### Option 1: PowerShell Script
```powershell
.\stop-kanban.ps1
```

### Option 2: Close Server Window
Just close the PowerShell window that says "KANBAN SERVER"

### Option 3: Manual Kill
```powershell
Stop-Process -Name node -Force
```

---

## 🐛 Troubleshooting

### "Failed to connect to Kanban server"

**Cause:** Server isn't running

**Fix:**
1. Open PowerShell
2. Go to: `cd C:\Users\MainUser\.openclaw\workspace\kanban-server`
3. Run: `npm start`
4. Keep that window open
5. Refresh your browser

### Server Starts Then Quits Immediately

**This is NORMAL in PowerShell!** The server is running in the background.

**Test it:**
```powershell
curl http://localhost:3000/health
```

If you see `{"success":true,...}` then it's working!

### "Port 3000 is already in use"

Another app is using port 3000.

**Fix:**
```powershell
# Kill all node processes
Stop-Process -Name node -Force

# Then start again
npm start
```

### Dashboard is Blank

1. Press `F12` (open developer tools)
2. Click "Console" tab
3. Look for red error messages
4. Most common: "Failed to fetch" = server not running

### Tasks Don't Update When Dragged

1. Check browser console (F12)
2. Verify server is running: `http://localhost:3000/health`
3. Try refreshing the page (Ctrl+R)

---

## 📊 Current Tasks (Pre-loaded)

Your board starts with 5 tasks:

**Backlog (4):**
- Task 1: Deploy Single Agent via Claude Code
- Task 2: Deploy 3 Parallel Agents
- Task 3: Create Agent Coordinator (Orchestrator Pattern)
- Task 4: Implement Agent-to-Agent Communication

**In Progress (1):**
- Task 5: SSH Cloud Server Setup

---

## 🔑 Quick Commands

### Check Server Status
```powershell
curl http://localhost:3000/health
```

### Get All Tasks (API)
```powershell
curl -H "Authorization: Bearer 8b985ef0af7a5ef3a880afa2f098089a77bbcae07f3b46ab" http://localhost:3000/api/v1/tasks
```

### Check What's Running
```powershell
Get-Process -Name node
```

### See Server Logs
```powershell
cd C:\Users\MainUser\.openclaw\workspace\kanban-server
Get-Content server.log -Tail 20
```

---

## 💡 Pro Tips

1. **Keep server window visible** - You can minimize it, but don't close it
2. **Use Ctrl+Shift+R** to hard refresh the dashboard if stuck
3. **Check F12 Console** for any JavaScript errors
4. **Server auto-saves** - All changes persist immediately
5. **Refresh after server restart** - Dashboard needs reload to reconnect

---

## 🎯 Success Checklist

- [ ] PowerShell window shows "KANBAN SERVER RUNNING" banner
- [ ] Window stays open (doesn't return to prompt)
- [ ] `http://localhost:3000/health` returns JSON
- [ ] Dashboard loads and shows 5 tasks
- [ ] Stats bar shows: 4 Backlog, 1 In Progress, 0 Review, 0 Done
- [ ] Can drag tasks between columns
- [ ] Changes persist after page refresh

---

**If all else fails:** Look at `KANBAN-README.md` for detailed docs
