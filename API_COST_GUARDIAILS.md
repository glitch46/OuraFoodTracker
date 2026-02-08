# API_COST_GUARDIAILS.md

**Budget:** $100 USD maximum  
**Current Spend:** $0.00 (as of 2026-01-31)  
**Status:** ✅ Within budget

---

## Cost Limits by API

### OpenAI API
- **Model:** gpt-4o (default for agents)
- **Cost per 1M tokens:** $5 input / $15 output
- **Daily limit:** $5 maximum
- **Hard stop at:** $90 total (leaves $10 buffer)

### GitHub API
- **Cost:** Free for most operations
- **Rate limit:** 5,000 requests/hour
- **Action:** Monitor usage, stay under limits

### Greptile API
- **Cost:** Check current pricing
- **Limit:** Research only, no bulk indexing
- **Action:** Test queries only, max 10/day

---

## Cost Tracking

### Daily Check (Automated)
Before any API call, check:
1. Current spend in `API_COST_TRACKER.md`
2. If spend > $90: STOP all API calls
3. If spend > $5 today: Pause until tomorrow
4. Log every call with estimated cost

### Cost Estimation Formula
```
Input tokens × $0.000005 + Output tokens × $0.000015 = Cost
```

**Conservative estimate:** Assume 2K input / 1K output per agent task
**Per-task cost:** ~$0.025 (can run 4,000 tasks on $100 budget)

---

## Automated Limits

### Hard Stops
- [ ] Daily spend exceeds $5 → Pause until 12 AM CST
- [ ] Total spend exceeds $90 → STOP all operations
- [ ] Single call estimate exceeds $1 → Require manual approval

### Approval Required
These actions need user confirmation:
- Indexing entire repositories (high token cost)
- Running >10 agents simultaneously
- Using GPT-4 Turbo (expensive model)
- Any operation estimated >$1

---

## Cost Tracker (Updated After Each Call)

| Date | API | Operation | Est. Cost | Running Total |
|------|-----|-----------|-----------|---------------|
| 2026-01-31 | OpenAI | Setup/Testing | $0.00 | $0.00 |
| | | | | |

---

## Emergency Protocol

**If budget exceeded:**
1. Immediately stop all API calls
2. Notify user in Telegram
3. Switch to local-only operations (Ollama on RTX 4080)
4. Do not resume until user confirms

**Current Status:** ✅ Safe to proceed
