# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

---

## 🍽️ HELIX FOOD TRACKER (Priority Task)

**When user says:** "add food", "log meal", "track nutrition", "add to helix/tracker"

**Dashboard:** http://192.168.1.253:3002/
**Server files:** `/home/chad/.openclaw/workspace/nutrition-tracker-local/`
**DB:** `/home/chad/.openclaw/workspace/nutrition-tracker-local/nutrition.db`

### ✅ CANONICAL LOGGING COMMAND (always use this):
```bash
node /home/chad/.openclaw/workspace/nutrition-tracker-local/add-entry.js \
  --date YYYY-MM-DD \
  --meal_type breakfast|lunch|dinner|snack \
  --food_name "Food Name" \
  --calories N --protein N --carbs N --fat N
```

### Example (multiple items):
```bash
node /home/chad/.openclaw/workspace/nutrition-tracker-local/add-entry.js --date 2026-02-13 --meal_type dinner --food_name "Seared tuna steak" --calories 240 --protein 40 --carbs 0 --fat 7
```

**meal_type options:** breakfast, lunch, dinner, snack
**Estimate macros** if user doesn't provide them. Use training data for common foods.
**Run one command per food item.** Each call inserts one row into nutrition_entries.

---

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.
