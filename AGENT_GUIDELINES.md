# Agent Guidelines - Error Reduction

## Tool Usage Best Practices

### File Editing Strategy

**IMPORTANT: Minimize edit tool failures**

#### When to use `write` vs `edit`:

1. **Use `write` tool for:**
   - HTML files (especially kanban-dashboard.html, tracker.html, etc.)
   - Files larger than 200 lines
   - Any file where edit has failed once
   - New files being created
   - Complete file replacements

2. **Use `edit` tool for:**
   - Small targeted changes (< 50 lines)
   - Configuration files (JSON, YAML)
   - Single-line or few-line fixes
   - When exact text match is certain

#### Edit Tool Failure Recovery

If an `edit` operation fails:
1. **DO NOT retry** the same edit with adjusted whitespace
2. **Immediately use `read`** to get the current file content
3. **Use `write`** to replace the entire file with changes applied

Example workflow:
```
1. edit fails →
2. read entire file →
3. write with modifications
```

### Telegram Network Errors

**sendChatAction failures are non-critical:**
- These indicate "typing..." indicators failing
- Messages still deliver successfully
- No action needed - continue normally

---

**Last Updated:** 2026-02-01
**Purpose:** Reduce recurring tool failures and improve agent efficiency
