# 🧬 Helix Food Tracker - Canonical Location

## Active Tracker (DO NOT TOUCH OTHER FOLDERS)

**Server Location:** `/home/chad/.openclaw/workspace/nutrition-tracker-local/`
**URL:** http://192.168.1.253:3001/
**GitHub Repo:** https://github.com/glitch46/OuraFoodTracker

### Files:
- `nutrition-tracker-space-lean.html` - Main tracker UI (served at root `/`)
- `server.js` - Express backend API
- `oura-sync.js` - Oura Ring data sync script
- `nutrition.db` - SQLite database
- `ecosystem.config.js` - PM2 config

### PM2 Process:
```bash
pm2 restart nutrition-server
pm2 logs nutrition-server
```

### Oura Ring Sync:
- **Automated:** 10 AM and 10 PM daily (CST) via cron jobs
- **Manual:** `node oura-sync.js [YYYY-MM-DD]`

## GitHub Deployment
- **Repo:** `OuraFoodTracker/` - GitHub mirror (use for deployments)
- Push changes from `nutrition-tracker-local/` to `OuraFoodTracker/` then to GitHub

## Deprecated Folders (DO NOT USE)
- `_deprecated/nutrition-old/` - Old localStorage-based tracker
- `_deprecated/nutrition-old-html/` - Static HTML version
- Any other `nutrition*` or `tracker*` files/folders not listed above

---
**Last Updated:** 2026-02-08 by Gilfoyle
**When in doubt, use:** `/home/chad/.openclaw/workspace/nutrition-tracker-local/`
