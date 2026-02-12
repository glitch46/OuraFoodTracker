# MEMORY.md - Gilfoyle's Long-Term Memory

## Nutrition SaaS Project (Started 2026-02-09)

**Status:** Scaffolding complete, ready for development

**Location:** `/home/chad/.openclaw/workspace/nutrition-saas/`

**Concept:** Multi-channel AI nutrition tracking SaaS. Users text meals → AI estimates macros.

**Stack:** Node.js, PostgreSQL, Clerk (auth), Groq (AI), Nutritionix (verified foods), Twilio (SMS/Voice), Stripe, Next.js PWA

**Key files for handoff:**
- `OPENCODE_BRIEFING.md` — Full project context for agents
- `PROMPTS.md` — 11 copy-paste prompts for OpenCode
- `migrations/001_initial_schema.sql` — PostgreSQL schema

**Kanban:** 20 tasks in `/home/chad/.openclaw/workspace/kanban-server/kanban-tasks.json`

---

## AI Mastery Bootcamp - Night Ops Delivery

**Completed:** 2026-02-05 at 02:00 hours  
**Location:** `/home/chad/.openclaw/workspace/ai-mastery-bootcamp/`  
**Repo:** Initialized with git, 4 commits

### Deliverables Created:
1. **COURSE_ROADMAP.md** - Complete 4-week interactive curriculum
2. **WEEK1_CHECKLIST.md** - Day-by-day completion tracker
3. **DAILY_LOG_TEMPLATE.md** - Progress tracking format
4. **README.md** - Repository overview

### Key Design Decisions:
- **Learning Style:** Video + interactive games (per user preference)
- **Pace:** 4-5 hours/day, 9am-12pm + 2pm-6pm
- **Hint System:** Subtle → escalating (level 1-4)
- **Schedule:** 7 AM daily briefing via Telegram
- **Emergency:** User phone noted but SMS not available via Telegram

### Week 1 Preview (Feb 6-10):
- **Day 1:** LLM Fundamentals + Prompt Basics
- **Day 2:** Agent Architecture + First Deployment  
- **Day 3:** Async Programming + Parallel Agents
- **Day 4:** CLI Mastery + Skills.sh
- **Day 5:** Advanced Prompting + Review

### Infrastructure Status:
- ✅ Kanban server (port 3000) - stable
- ✅ Nutrition tracker (port 3001) - restarted, stable
- ✅ AWS server (18.119.124.193) - accessible
- ✅ Git repo created and committed

### Morning Briefing Scheduled:
- **Time:** 7:00 AM daily
- **Content:** Day's priorities, quick links, motivation

---

## Nutrition Tracking Protocol

**🧬 CANONICAL TRACKER LOCATION:**
- **Server:** `/home/chad/.openclaw/workspace/nutrition-tracker-local/`
- **URL:** http://192.168.1.253:3001/
- **GitHub:** https://github.com/glitch46/OuraFoodTracker
- **PM2 Process:** `nutrition-server`
- **DO NOT USE** any other nutrition/tracker folders (all deprecated)

**🎯 KANBAN SERVER (as of 2026-02-12):**
- **Port:** 3002 (moved from 3000 to free up for SaaS)
- **URL:** http://localhost:3002/dashboard
- **PM2 Process:** `kanban-server`

**📊 DAILY CRON JOBS (created 2026-02-12):**
- **9 AM:** Morning Briefing (Kanban tasks, productivity outlook)
- **10 PM:** Evening Health Summary (nutrition vs goals, Oura scores)

**🥗 FREE NUTRITION APIs FOR SAAS:**
1. **USDA FoodData Central** (primary) - https://fdc.nal.usda.gov/api-guide.html
2. **CalorieNinjas** (NLP fallback) - https://calorieninjas.com/api
3. **Open Food Facts** (barcodes) - https://world.openfoodfacts.org/api

**Daily Macro Goals (as of 2026-02-11):
- Calories: 1,600
- Protein: 150g
- Carbs: 150g
- Fat: 70g

**PROTOCOL: Auto-add food to Helix Tracker**
- **Rule:** Whenever user mentions food items, meals, or ingredients → automatically add to Helix tracker
- **No confirmation needed:** Just log it and report the macros
- **Estimation:** Use reasonable macro estimates when exact values unknown
- **API:** POST to `http://localhost:3001/api/v1/entries/YYYY-MM-DD`

**When user says to add/log/track food, nutrition, or activity:**

1. **Update BOTH files:**
   - `nutrition/2026-MM-DD.md` - Markdown log (for git history)
   - `nutrition/tracker.html` - Add to seed function (for dashboard display)

2. **For tracker.html updates:**
   - Find the appropriate `seedToday[Meal]()` function
   - Add new items to the array
   - Include: name, cal, protein, carbs, fat
   - If function doesn't exist, create it following existing pattern

3. **Example pattern:**
   ```javascript
   function seedTodayDinner() {
       const today = '2026-02-01';
       const dinnerData = [
           {name: "Food Item Name", cal: 750, protein: 45, carbs: 40, fat: 30}
       ];
       if (!localStorage.getItem(`nutrition-${today}-dinner`)) {
           localStorage.setItem(`nutrition-${today}-dinner`, JSON.stringify(dinnerData));
       }
   }
   ```

4. **Don't forget:**
   - Call the new function in the init section at bottom
   - Update markdown file with same data
   - Calculate and update daily totals

## Daily Priorities → Kanban Board Protocol

**When user provides daily priorities or morning briefing:**

1. **Create tasks for each priority:**
   - Add to `kanban-server/kanban-tasks.json` (local workspace)
   - Sync to AWS kanban server via SCP
   - Restart kanban-server to reload tasks

2. **Task format:**
   - ID: Increment from highest existing task ID
   - Priority: critical/medium/low based on urgency
   - Status: "backlog" (user moves to in-progress)
   - Tags: Include time estimate, category

3. **Sync to AWS:**
   ```bash
   scp kanban-tasks.json ubuntu@18.119.124.193:~/kanban-server/
   ssh ubuntu@18.119.124.193 "pm2 restart kanban-server"
   ```

4. **Don't forget:**
   - Commit local changes to git
   - Verify tasks appear on kanban dashboard
   - Update task status as work progresses

---
*Last Updated: 2026-02-02*
