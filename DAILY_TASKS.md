# DAILY_TASKS.md - Swarm Agent Deployment

**Generated:** 2026-02-01 07:00 CST  
**Today's Focus:** Deploy Your First Agent  
**Estimated Time:** 30 minutes  
**Goal:** Single working agent that returns useful output

---

## 🎯 Today's Task: Deploy Single Agent via OpenClaw

### Prerequisites
- Windows PowerShell or Terminal
- OpenClaw installed and configured
- OpenAI API key (already stored)

---

## Step-by-Step Instructions

### Step 1: Open Terminal (2 min)
```powershell
# Press Win + X, select "Windows PowerShell" or "Terminal"
# OR search "PowerShell" in Start menu

# Navigate to workspace
cd C:\Users\MainUser\.openclaw\workspace

# Verify you're in the right place
pwd
# Should show: C:\Users\MainUser\.openclaw\workspace
```

### Step 2: Spawn Your First Agent (1 min)
```powershell
# Run this command exactly:
openclaw sessions spawn "Research the top 3 AI agent frameworks in 2025. For each, list: name, primary use case, and key feature. Return as a markdown table."
```

**What happens:**
- Command sends task to OpenClaw
- OpenClaw spawns isolated agent session
- Agent uses OpenAI API to complete research
- Results return to your Telegram chat

### Step 3: Wait for Completion (3-5 min)
- Agent is running in background
- Do not close terminal
- Check Telegram for results
- Typical wait: 2-5 minutes

### Step 4: Verify Output (2 min)
Check that agent returned:
- [ ] A markdown table
- [ ] 3 agent frameworks listed
- [ ] Primary use cases described
- [ ] Key features highlighted

**If output is good:** Move to Step 5  
**If output is bad:** See Troubleshooting below

### Step 5: Document Results (5 min)
```powershell
# Create today's memory file
notepad memory\2026-02-01.md
```

Paste this template and fill it in:
```markdown
# 2026-02-01 - First Agent Deployment

## Task Completed
Deployed single agent via OpenClaw sessions spawn

## Agent Task
"Research the top 3 AI agent frameworks in 2025..."

## Results Summary
[Copy agent output here]

## Observations
- Time to completion: [X] minutes
- Output quality: [Good/Okay/Poor]
- Issues encountered: [None/List them]

## Next Steps
Deploy 3 parallel agents (Task 2 from TASKS.md)
```

### Step 6: Update Kanban Board (3 min)
1. Open `TASKS.md` in VS Code or Notepad
2. Find "Task 1: Deploy Single Agent"
3. Cut the entire task section (from `### Task 1` to the `---` line after it)
4. Paste it under the "⚫ DONE" section
5. Save the file

---

## ✅ Success Criteria

You have successfully completed today's task if:
- [ ] Agent spawned without errors
- [ ] Agent completed and returned results
- [ ] Output is formatted as requested
- [ ] Results documented in memory file
- [ ] Kanban board updated (Task 1 moved to DONE)

---

## 🐛 Troubleshooting

### "openclaw: command not found"
**Fix:** OpenClaw CLI not in PATH
```powershell
# Try full path:
& "C:\Program Files\OpenClaw\bin\openclaw.exe" sessions spawn "..."

# Or add to PATH:
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\OpenClaw\bin", "User")
```

### Agent hangs (no response after 10 min)
**Fix:** Check API key
1. Open TOOLS.md
2. Verify OpenAI key is valid
3. Test key manually if needed
4. Try simpler task: `openclaw sessions spawn "Say hello"`

### "Permission denied" or auth errors
**Fix:** Notify Gilfoyle immediately
- Credentials may need refresh
- API key may be expired

### Output is garbage/unstructured
**Fix:** Refine the prompt
```powershell
# Try more specific task:
openclaw sessions spawn "List exactly 3 AI agent frameworks. For each, provide: 1) Name, 2) One-sentence description, 3) Best use case. Format as bullet points."
```

---

## 📚 Reference Materials

- **Full Task Details:** See `TASKS.md` → Task 1
- **Tomorrow's Task:** Deploy 3 Parallel Agents
- **Questions:** Ask Gilfoyle in Telegram

---

## 🎯 Why This Matters

This is the foundation of swarm deployment. You need to:
1. Understand how agents spawn
2. See how they return results
3. Learn to verify output quality
4. Practice the deployment workflow

**Master this, then we scale to 3 agents, then 10, then a swarm.**

---

**Ready?** Open PowerShell and run Step 1 now.
