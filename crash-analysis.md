# Node Server Crash Analysis (2026-02-06)

## Scope
- Nutrition server: `/home/chad/.openclaw/workspace/nutrition-tracker-local/server.js`
- Kanban server: `/home/chad/.openclaw/workspace/kanban-server/server.js`

## Executive Summary
Both servers are **single-process Node apps with no global crash protection or process manager**. If **any unhandled exception or unhandled promise rejection** occurs (including errors thrown inside route handlers, middleware, or async DB code), **Node exits**. That matches the symptoms: process disappears, ports refuse connections, and `pkill -f "node.*server"` finds nothing.

There is **no global error logging to disk** and **no restart mechanism**, so crashes look like silent downtime.

## Nutrition Server Findings
File: `nutrition-tracker-local/server.js`

### High‑risk crash vectors
1. **No global crash handlers** (uncaught exceptions / unhandled rejections)
   - **Missing**: `process.on('uncaughtException')` and `process.on('unhandledRejection')`
   - Result: any uncaught error exits the process.
   - Relevant area: end of file around lines **320–327** (only SIGINT handler exists).

2. **SQLite errors not globally handled**
   - No database error listener or serialization.
   - If SQLite throws outside the route try/catch or in non-awaited callbacks, it can crash.
   - DB created at **line 15** with no `db.on('error', …)`.

3. **Async errors in non‑route code**
   - Cron job runs `node oura-sync.js` (lines **280–290**). If `oura-sync.js` throws synchronously (before callback), or if it triggers unhandled rejections in that child process, it won’t crash this server directly, but if that script mutates shared DB files and causes SQLite errors later, it can.

### Logging
- Only `console.log` / `console.error`. **No log file** or structured logger. If the process dies, logs are lost unless stdout is captured by a supervisor.

### Fixes (specific edits)
Add global handlers near the bottom (after server startup, before SIGINT handler):
- **Add around line 319**:
  - `process.on('uncaughtException', …)`
  - `process.on('unhandledRejection', …)`
  - Optionally `server.on('error', …)`
  - `db.on('error', …)`

Example snippet:
```js
process.on('uncaughtException', (err) => {
  console.error('🔥 Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('🔥 Unhandled Rejection:', reason);
});

server.on('error', (err) => {
  console.error('🔥 Server error:', err);
});

db.on('error', (err) => {
  console.error('🔥 SQLite error:', err);
});
```

## Kanban Server Findings
File: `kanban-server/server.js`

### High‑risk crash vectors
1. **No global crash handlers**
   - Missing uncaught exception / unhandled rejection handlers.
   - Relevant area: end of file around **lines 165–180** only SIGTERM/SIGINT handlers exist.

2. **Potential errors inside imported middleware/routes**
   - `require('./middleware/auth')` and `require('./routes/tasks')` (lines **92–96**) may throw or reject promises that are not caught.
   - If any async route handler throws outside Express error handling (common in Promise chains without `next(err)`), process can crash.

3. **Duplicate route definition**
   - `app.get('/')` defined twice (lines **111–118**). Not a crash cause, but redundant.

### Logging
- Only `console.log` / `console.error`. No file logger or crash reporting.

### Fixes (specific edits)
Add global handlers near the bottom (after server startup, before SIGTERM/SIGINT):
- **Add around line 164**:
  - `process.on('uncaughtException', …)`
  - `process.on('unhandledRejection', …)`
  - `server.on('error', …)`

Example snippet:
```js
process.on('uncaughtException', (err) => {
  console.error('🔥 Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('🔥 Unhandled Rejection:', reason);
});

server.on('error', (err) => {
  console.error('🔥 Server error:', err);
});
```

Remove the duplicate root route (lines **111–118**) to avoid confusion.

## Root Cause Analysis (Most Likely)
- **Primary cause:** Unhandled exception or unhandled promise rejection causing Node to exit.
- **Secondary cause:** No process supervisor or auto-restart, so downtime persists until manual restart.
- **Contributing factor:** Logs are only in stdout; if not captured, the crash looks “silent.”

## Stability Recommendations
1. **Add global crash handlers** (shown above) in both servers.
2. **Run under a supervisor** so crashes restart automatically.
   - **PM2** (easy), **systemd** (robust), or **forever**.
3. **Enable log capture**
   - Use `pm2 logs`, or output to file via a logger like pino/winston.
4. **Add health check monitoring**
   - A simple cron or watchdog to hit `/health` and restart if down.
5. **Add DB error hooks**
   - `db.on('error')` and consider `db.serialize()` for consistent SQLite usage.
6. **Instrument memory**
   - Periodically log `process.memoryUsage()` to detect leaks.

## Next Steps to Confirm Root Cause
- Check system logs (journalctl or pm2 logs) to capture the **exact exception**.
- Inspect `oura-sync.js` and kanban `routes/tasks` for async errors not caught.
- Add logging to file for crash traces.
