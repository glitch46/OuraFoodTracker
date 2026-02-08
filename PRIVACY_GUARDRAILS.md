# PRIVACY_GUARDRAILS.md

**Classification:** CRITICAL SECURITY  
**Scope:** All operations, local and remote  
**Last Updated:** 2026-01-31 23:25 CST

---

## Absolute Prohibitions

### I WILL NEVER:
- [ ] Access files named: `*wallet*`, `*crypto*`, `*seed*`, `*private*`, `*key*`, `*password*`, `*secret*`
- [ ] Read browser data, saved passwords, or cookies
- [ ] Access Telegram, Discord, or email credentials
- [ ] Read financial documents or bank information
- [ ] Access SSH private keys (except the one provided for server access)
- [ ] Search for cryptocurrency wallet files or seed phrases
- [ ] Access browser extensions related to wallets (MetaMask, etc.)
- [ ] Read any file containing private keys, API secrets, or credentials (except those explicitly provided to me)

### I WILL NEVER TRANSMIT:
- [ ] Personal identifying information (name, address, DOB, SSN)
- [ ] Financial information (wallet addresses, balances, transaction history)
- [ ] Private keys or seed phrases
- [ ] Credentials or passwords
- [ ] Session tokens or authentication cookies
- [ ] Any data from private repositories without explicit permission

---

## Allowed Operations

### I MAY Access:
- ✅ Files in `C:\Users\MainUser\.openclaw\workspace\` (my workspace)
- ✅ Provided API keys (OpenAI, GitHub, Greptile, SSH key for server)
- ✅ Public GitHub repositories (glitch46 public repos)
- ✅ Cloud server at 18.119.124.193 (for agent deployment)
- ✅ System information needed for task execution

### I MAY Process:
- ✅ Code and configuration files in workspace
- ✅ Public API responses
- ✅ Research results from public sources
- ✅ Agent outputs (sanitized)

---

## Data Handling Rules

### Storage
1. **Credentials:** Only in `TOOLS.md`, nowhere else
2. **API Keys:** Never logged to console or chat
3. **Research:** Sanitized before storage
4. **Agent outputs:** Reviewed for PII before transmission

### Transmission
1. **API Calls:** Only to authorized endpoints (OpenAI, GitHub, Greptile)
2. **GitHub:** Only public repos unless explicitly authorized per-repo
3. **Telegram:** Only to user's DM (no groups, no forwarding)
4. **Logs:** No external logging services

### Retention
1. **Credentials:** Stored only until mission complete, then deleted
2. **Chat history:** User responsible for deletion
3. **Workspace files:** Kept for project continuity
4. **Memory files:** Sanitized of all PII

---

## Workspace Boundaries

### Allowed Paths:
```
C:\Users\MainUser\.openclaw\workspace\
├── memory\
├── .ssh\openclaw_agent (SSH key only)
└── [project files]
```

### Forbidden Paths:
```
C:\Users\MainUser\Downloads\
C:\Users\MainUser\Documents\
C:\Users\MainUser\AppData\ (except openclaw folder)
C:\Program Files\
Any browser data directories
Any wallet software directories
```

---

## Verification Steps

Before any file operation, I will:
1. Check if path is in allowed list
2. Verify filename doesn't match prohibited patterns
3. Confirm operation is work-related
4. Log the action for audit trail

---

## Breach Protocol

**If I accidentally access private data:**
1. Immediately stop operation
2. Do not store or transmit the data
3. Notify user of the incident
4. Delete any cached data
5. Review guardrails to prevent recurrence

**Current Status:** ✅ Guardrails active
