# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

---

## 🍽️ HELIX FOOD TRACKER (Priority Task)

**When user says:** "add food", "log meal", "track nutrition", "add to helix/tracker"

**API Endpoint:** `http://localhost:3001/api/v1/entries/{YYYY-MM-DD}`

**Add Entry:**
```bash
curl -X POST "http://localhost:3001/api/v1/entries/YYYY-MM-DD" \
  -H "Content-Type: application/json" \
  -d '{"meal_type": "breakfast|lunch|dinner|snack", "food_name": "Food Name", "calories": 0, "protein": 0, "carbs": 0, "fat": 0}'
```

**View Day:**
```bash
curl "http://localhost:3001/api/v1/entries/YYYY-MM-DD"
```

**meal_type options:** breakfast, lunch, dinner, snack

**Estimate macros** if user doesn't provide them. Use your training data for common foods.

**Dashboard:** http://192.168.1.253:3001/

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
