# 🔒 Security Audit Report

**Date:** 2026-02-02  
**Auditor:** Subagent Security Scan  
**Scope:** `/mnt/c/Users/MainUser/.openclaw/workspace/`

---

## 📊 Executive Summary

| Severity | Count |
|----------|-------|
| 🔴 Critical | 5 |
| 🟠 Warning | 7 |
| 🔵 Recommendation | 6 |

---

## 🔴 CRITICAL ISSUES (Fix Immediately)

### 1. Exposed API Key in Credentials File

**File:** `credentials/moltroad.json`  
**Issue:** Plaintext API key stored in workspace

```json
{
  "id": "3ab1bd97-befa-4f73-8ce7-6af9d6377a79",
  "name": "Gilfoyle_DLoTS",
  "api_key": "32522aae6f7b394d30e95c0efc5964f66adc8813fde0e6ef99df760bde623d17",
  "base_url": "https://moltroad.com/api/v1"
}
```

**Risk:** Anyone with access to this file can use your API key.

**Fix:**
1. Move to environment variables:
```bash
# Add to .env (not committed)
MOLTROAD_API_KEY=32522aae6f7b394d30e95c0efc5964f66adc8813fde0e6ef99df760bde623d17
```
2. Delete the JSON file and rotate the API key
3. Add `credentials/` to `.gitignore`

---

### 2. Hardcoded Token in HTML Dashboard

**File:** `kanban-dashboard.html` (Line ~470)  
**Issue:** Auth token hardcoded in client-side JavaScript

```javascript
const API = {
    baseURL: 'http://localhost:3000/api/v1',
    token: '8b985ef0af7a5ef3a880afa2f098089a77bbcae07f3b46ab',  // ⚠️ EXPOSED
    // ...
};
```

**Risk:** Token visible in browser DevTools; can be extracted by any script on the page.

**Fix:**
```javascript
// Option 1: Prompt user for token (local-only use)
const API = {
    baseURL: 'http://localhost:3000/api/v1',
    token: localStorage.getItem('KANBAN_TOKEN') || prompt('Enter auth token:'),
    // ...
};

// Option 2: Use httpOnly cookies (server-side session)
// Requires server changes to issue session cookies
```

---

### 3. Weak Default Auth Token in Nutrition Server

**Files:** 
- `nutrition/nutrition-server/.env`
- `nutrition-server/.env`
- `nutrition/nutrition-server/ecosystem.config.js`
- `nutrition/nutrition-server/server.js`

**Issue:** Default token `nutrition-secret-token` is hardcoded and predictable

```javascript
// server.js line 11
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'nutrition-secret-token';
```

```javascript
// ecosystem.config.js line 12
AUTH_TOKEN: 'nutrition-secret-token'
```

**Risk:** Anyone can guess this token and access your nutrition data.

**Fix:**
```bash
# Generate a secure random token
openssl rand -hex 32
# Example output: a4b7c9d2e5f8g1h3i6j9k2l5m8n1o4p7q0r3s6t9u2v5w8x1y4z7

# Update .env files
AUTH_TOKEN=a4b7c9d2e5f8g1h3i6j9k2l5m8n1o4p7q0r3s6t9u2v5w8x1y4z7
```

Remove the fallback default in server.js:
```javascript
// Before:
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'nutrition-secret-token';

// After:
const AUTH_TOKEN = process.env.AUTH_TOKEN;
if (!AUTH_TOKEN) {
  console.error('❌ AUTH_TOKEN environment variable is required');
  process.exit(1);
}
```

---

### 4. Auth Token Exposed in .env Files (Committed to Workspace)

**Files:**
- `kanban-server/.env`
- `nutrition/nutrition-server/.env`
- `nutrition-server/.env`

**Issue:** .env files containing secrets are present in the workspace directory. If this workspace is synced/shared, tokens are exposed.

```
# kanban-server/.env
PORT=3000
AUTH_TOKEN=8b985ef0af7a5ef3a880afa2f098089a77bbcae07f3b46ab
DATA_FILE=../kanban-tasks.json
```

**Risk:** Secrets could be accidentally committed to git, synced to cloud storage, or viewed by other users.

**Fix:**
1. Add ALL .env files to `.gitignore`:
```
# .gitignore
.env
.env.*
*.env
```
2. Rotate all exposed tokens NOW
3. Use `.env.example` files with placeholder values:
```bash
# .env.example
PORT=3000
AUTH_TOKEN=your-secure-token-here
DATA_FILE=../kanban-tasks.json
```

---

### 5. XSS Vulnerability - Unsanitized innerHTML with User Data

**Files:**
- `kanban-dashboard.html` (multiple lines)
- `nutrition/nutrition-server/public/index.html`
- `nutrition-server/public/index.html`
- `nutrition/tracker.html`

**Issue:** User-controlled data (task titles, food names) rendered via innerHTML without proper sanitization.

```javascript
// kanban-dashboard.html ~line 480
function renderTaskCard(task) {
    return `
        <div class="task-card ${task.priority}">
            <div class="task-title">${escapeHtml(task.title)}</div>  // ✅ Good
        </div>
    `;
}

// BUT in ~line 612:
document.getElementById('modalBody').innerHTML = content;  // ⚠️ content may contain staticDetails
```

```javascript
// nutrition-server/public/index.html ~line 292
container.innerHTML = filtered.map(food => `
    <div class="food-name">${food.name}</div>  // ⚠️ NOT ESCAPED
    // ...
`).join('');
```

**Risk:** If an attacker can inject malicious food names or task titles (e.g., `<img src=x onerror=alert(1)>`), they can execute JavaScript in other users' browsers.

**Fix for ALL HTML files:**
```javascript
// Add this helper function
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Use it everywhere you render user data:
container.innerHTML = filtered.map(food => `
    <div class="food-name">${escapeHtml(food.name)}</div>
    // ...
`).join('');
```

---

## 🟠 WARNINGS (Should Address)

### 1. SQLite Database Path Traversal Risk (Low)

**File:** `nutrition-server/server.js` (Line 29)

```javascript
const db = new sqlite3.Database('./nutrition.db', (err) => {
```

**Issue:** Database is stored in the current working directory. If the server is started from a different directory, a different database could be used.

**Fix:**
```javascript
const path = require('path');
const DB_PATH = path.join(__dirname, 'nutrition.db');
const db = new sqlite3.Database(DB_PATH, (err) => {
```

---

### 2. Overly Permissive CORS Configuration

**File:** `kanban-server/server.js`

```javascript
// Lines 11-36
app.use((req, res, next) => {
  const origin = req.headers.origin;
  
  if (origin === 'null') {
    res.setHeader('Access-Control-Allow-Origin', 'null');
    // ...
  } else if (!origin) {
    res.setHeader('Access-Control-Allow-Origin', '*');  // ⚠️ Any origin
```

**Risk:** Allows requests from any origin when no Origin header is present.

**Fix:** Implement allowlist:
```javascript
const ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'null',  // file:// protocol
    'file://'
];

app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin || '*');
    } else {
        return res.status(403).json({ error: 'CORS blocked' });
    }
    // ...
});
```

---

### 3. Sensitive Token in Oura Sync Environment Variable Reference

**File:** `skills/oura-sync/oura-sync.js`

```javascript
const OURA_TOKEN = process.env.OURA_TOKEN;
const NUTRITION_TOKEN = process.env.NUTRITION_TOKEN || 'nutrition-secret-token';  // ⚠️
```

**Issue:** Falls back to weak default token.

**Fix:**
```javascript
const NUTRITION_TOKEN = process.env.NUTRITION_TOKEN;
if (!NUTRITION_TOKEN) {
    console.error('❌ NUTRITION_TOKEN environment variable required');
    process.exit(1);
}
```

---

### 4. Express Static Serves Parent Directory

**File:** `kanban-server/server.js` (Line 61)

```javascript
app.use(express.static(path.join(__dirname, '..')));
```

**Risk:** Serves ALL files in the parent directory, which could expose config files, other projects, or sensitive data.

**Fix:** Only serve specific public assets:
```javascript
// Option 1: Create a dedicated public folder
app.use(express.static(path.join(__dirname, 'public')));

// Option 2: Serve only specific files
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'kanban-dashboard.html'));
});
```

---

### 5. No Rate Limiting on Auth Endpoints

**Files:** `kanban-server/middleware/auth.js`, `nutrition-server/server.js`

**Issue:** No rate limiting means attackers can brute-force tokens.

**Fix:** Add rate limiting:
```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests, please try again later' }
});

app.use('/api', authLimiter);
```

---

### 6. DATA_FILE Environment Variable Path Traversal

**File:** `kanban-server/utils/fileStore.js`

```javascript
const DATA_FILE = path.resolve(__dirname, process.env.DATA_FILE || '../kanban-tasks.json');
```

**Issue:** If `DATA_FILE` is set to a malicious value (e.g., `../../../../etc/passwd`), it could read/write arbitrary files.

**Fix:**
```javascript
const DATA_FILE_NAME = process.env.DATA_FILE || 'kanban-tasks.json';
// Sanitize: only allow alphanumeric, dash, underscore, dot
if (!/^[\w\-\.]+$/.test(DATA_FILE_NAME)) {
    throw new Error('Invalid DATA_FILE name');
}
const DATA_FILE = path.resolve(__dirname, '..', DATA_FILE_NAME);
```

---

### 7. Test Credentials in node_modules

**File:** `nutrition-server/node_modules/node-gyp/test/fixtures/server.key`

**Issue:** Private key file exists in dependencies.

**Risk:** Low (this is a test fixture from node-gyp, not production credentials).

**Fix:** No action needed, but be aware when auditing.

---

## 🔵 RECOMMENDATIONS (Best Practices)

### 1. Implement Helmet CSP Headers

**Files:** Both servers use Helmet but disable CSP.

```javascript
// Currently:
app.use(helmet({
  contentSecurityPolicy: false,  // ⚠️ CSP disabled
}));
```

**Recommendation:** Enable CSP with appropriate policies:
```javascript
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
    }
  }
}));
```

---

### 2. Add Input Validation on All API Endpoints

**Files:** `kanban-server/routes/tasks.js`, `nutrition-server/server.js`

**Recommendation:** Validate input data types and lengths:
```bash
npm install joi
```

```javascript
const Joi = require('joi');

const taskSchema = Joi.object({
    title: Joi.string().max(200).required(),
    priority: Joi.string().valid('critical', 'medium', 'low'),
    status: Joi.string().valid('backlog', 'in-progress', 'review', 'done'),
    description: Joi.string().max(5000)
});

router.post('/', async (req, res, next) => {
    const { error, value } = taskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    // ... proceed with validated value
});
```

---

### 3. Use HTTPS for Local Development

**Recommendation:** Generate self-signed certs for localhost:
```bash
# Generate certs
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes

# Update server.js
const https = require('https');
const fs = require('fs');

const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app).listen(PORT);
```

---

### 4. Implement Session-Based Auth Instead of Static Tokens

**Current:** Static Bearer tokens that never expire.

**Recommendation:** Use session-based auth with httpOnly cookies:
```bash
npm install express-session
```

```javascript
const session = require('express-session');

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: true, 
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000  // 24 hours
    }
}));
```

---

### 5. Add Security Headers for Clickjacking Protection

**Recommendation:**
```javascript
app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});
```

---

### 6. Audit npm Dependencies

**Recommendation:** Check for vulnerable packages:
```bash
# In each project directory:
cd kanban-server && npm audit
cd nutrition-server && npm audit

# Auto-fix where possible:
npm audit fix
```

---

## ✅ Positive Findings

1. **Helmet is used** - Both servers use Helmet middleware
2. **Auth middleware exists** - API routes require authentication
3. **No hardcoded database passwords** - SQLite doesn't require credentials
4. **Atomic file writes** - kanban-server uses temp file + rename pattern
5. **Some HTML escaping exists** - `escapeHtml()` function in kanban-dashboard.html (but not used consistently)
6. **SIGTERM/SIGINT handlers** - Graceful shutdown implemented

---

## 📋 Remediation Checklist

### Immediate (Today)
- [ ] Rotate all exposed tokens (kanban, nutrition, moltroad)
- [ ] Delete `credentials/moltroad.json` after moving key to env
- [ ] Add `.env` files to `.gitignore`
- [ ] Remove hardcoded token from `kanban-dashboard.html`

### This Week
- [ ] Add `escapeHtml()` to all innerHTML insertions
- [ ] Remove default fallback tokens from server code
- [ ] Fix CORS configuration to use allowlist
- [ ] Add rate limiting middleware

### Next Sprint
- [ ] Implement input validation with Joi
- [ ] Add CSP headers via Helmet
- [ ] Consider session-based auth
- [ ] Run `npm audit` and update vulnerable packages

---

## 🔗 References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Checklist](https://blog.risingstack.com/node-js-security-checklist/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

*Report generated: 2026-02-02 22:46 CST*
