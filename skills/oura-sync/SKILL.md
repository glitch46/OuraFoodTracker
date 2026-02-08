# Oura Sync Skill

Syncs Oura Ring activity data AND scores to your nutrition tracker automatically.

## What This Skill Does

Fetches your daily data from Oura Ring and adds it to your nutrition log:

**Activity Data:**
- Active calories burned (from steps/exercise)
- Resting/BMR calories
- Step count

**Oura Scores (Saved to Server):**
- Readiness Score (0-100)
- Sleep Score (0-100)
- Activity Score (0-100)

## Setup

1. Oura token is already configured in `.env`
2. Nutrition API URL and token in `.env`

## Usage

### Manual Sync
```bash
node /mnt/c/Users/MainUser/.openclaw/workspace/skills/oura-sync/oura-sync.js [YYYY-MM-DD]
```

### Historical Sync (Backfill)
```bash
# Sync specific date
node skills/oura-sync/oura-sync.js 2026-01-31

# Sync range of dates
for date in 2026-01-31 2026-02-01 2026-02-02; do
  node skills/oura-sync/oura-sync.js $date
done
```

### Auto Sync (Cron)
Runs daily at 11:55 PM CST to sync the day's activity and scores.

## Data Flow

```
Oura Ring → Oura API → Sync Script → Nutrition API → Your Tracker
                   ↓
              Oura Scores (readiness/sleep/activity)
                   ↓
              Displayed in tracker.html per date
```

## What Gets Saved

### 1. Activity Entries (Nutrition Log)
- **Active calories**: Subtracted from daily total (exercise burns)
- **Resting calories**: Subtracted from daily total (BMR)
- **Net calories**: Consumed - Burned = Your actual intake vs target

### 2. Oura Scores (Separate Endpoint)
Saved to `/api/v1/oura/YYYY-MM-DD`:
```json
{
  "readiness": 78,
  "sleep": 81,
  "activity": 85,
  "steps": 12428,
  "active_calories": 810,
  "total_calories": 2847
}
```

## Display in Tracker

The `tracker.html` fetches Oura scores per date and displays:
- Circular progress rings for readiness/sleep/activity
- Activity metrics (steps, calories burned, etc.)

## Notes

- Activity entries show as negative calories (burned, not consumed)
- Oura scores are saved separately and displayed in the UI
- Sync is idempotent - running twice won't duplicate entries
- Activity scores may be null for some dates (Oura limitation)
- Historical sync available by passing a date argument