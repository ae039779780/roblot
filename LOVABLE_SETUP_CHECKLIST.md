# Lovable.dev Setup Checklist

Complete step-by-step checklist for importing and configuring Paperclip + Rafo-B in Lovable.dev

---

## Phase 1: Preparation (Before Upload)

### 1.1 Collect Required Files

- [ ] Verify `package.json` exists in project root
  - [ ] Contains all 6 dependencies
  - [ ] Scripts are correct (dev, test, lint)
  - [ ] Node engine requirement is >=18.0.0

- [ ] Verify `src/server.js` exists
  - [ ] File size approximately 6.7 KB
  - [ ] Contains Express.js setup
  - [ ] Contains 7 API endpoints

- [ ] Verify `src/paperclip-agents.js` exists
  - [ ] File size approximately 8.1 KB
  - [ ] Contains agent templates
  - [ ] Contains CLI interface

- [ ] Verify `.env.example` exists
  - [ ] Contains all 14+ environment variables
  - [ ] Has example values (not secrets)

- [ ] Create `lovable.config.json` (from provided template)
  - [ ] Project metadata filled in
  - [ ] Runtime configuration set
  - [ ] All endpoints defined

### 1.2 Prepare for Upload

- [ ] Ensure `.env` file NOT included (contains secrets!)
  - [ ] Delete or move `.env` to safe location
  - [ ] Only `.env.example` should be uploaded

- [ ] Ensure `node_modules/` NOT included
  - [ ] Will be created by npm install in Lovable
  - [ ] Uploading saves bandwidth

- [ ] Ensure `.git/` folder NOT included
  - [ ] Remove git metadata
  - [ ] Lovable will handle version control

- [ ] Remove unnecessary files
  - [ ] Delete `.DS_Store` (macOS)
  - [ ] Delete `*.log` files
  - [ ] Delete `.tmp/` directories

- [ ] Create export package
  - [ ] Create folder: `paperclip-rafo-b-lovable-import/`
  - [ ] Copy `package.json` to root
  - [ ] Copy `src/` folder
  - [ ] Copy `.env.example` to root
  - [ ] Copy `lovable.config.json` to root
  - [ ] Verify structure matches documentation

### 1.3 Final Pre-Upload Verification

- [ ] Files are clean (no git, node_modules, .env)
- [ ] All required files present:
  - [ ] package.json
  - [ ] src/server.js
  - [ ] src/paperclip-agents.js
  - [ ] .env.example
  - [ ] lovable.config.json
- [ ] File paths are correct
- [ ] No spaces or special characters in paths
- [ ] Ready to upload

---

## Phase 2: Project Creation in Lovable

### 2.1 Create Lovable Account

- [ ] Go to https://lovable.dev
- [ ] Create account or login
- [ ] Verify email (if new account)
- [ ] Check dashboard loads

### 2.2 Create New Project

- [ ] Click "New Project" button
- [ ] Choose "Import Existing Project"
- [ ] Give project a name: "Paperclip + Rafo-B"
- [ ] Add description: "AI agent orchestration for fintech"
- [ ] Select project type: "Node.js"

### 2.3 Upload Project Files

**Option A - Upload ZIP:**
- [ ] Create ZIP file of project folder
  - [ ] Verify ZIP contains all 5 required files
  - [ ] ZIP file size < 100 MB
- [ ] Click "Upload ZIP"
- [ ] Select `paperclip-rafo-b-lovable-import.zip`
- [ ] Wait for upload to complete
- [ ] Lovable auto-extracts files

**Option B - Upload Individual Files:**
- [ ] Click "Upload Files"
- [ ] Select `package.json`
- [ ] Create `src/` folder
- [ ] Upload `src/server.js` to `src/`
- [ ] Upload `src/paperclip-agents.js` to `src/`
- [ ] Upload `.env.example` to root
- [ ] Upload `lovable.config.json` to root
- [ ] Verify all files appear in file explorer

**Option C - Create in Editor:**
- [ ] Create new project in Lovable
- [ ] Open file explorer
- [ ] Create `src/` folder (right-click → New Folder)
- [ ] Create `package.json` (right-click → New File)
- [ ] Paste content from source
- [ ] Create `src/server.js`
- [ ] Paste content from source
- [ ] Create `src/paperclip-agents.js`
- [ ] Paste content from source
- [ ] Create `.env.example`
- [ ] Paste content from source
- [ ] Create `lovable.config.json`
- [ ] Paste content from source

### 2.4 Verify Project Structure

- [ ] Check file explorer in Lovable
- [ ] Verify all files present:
  - [ ] ✓ package.json in root
  - [ ] ✓ src/ folder exists
  - [ ] ✓ src/server.js visible
  - [ ] ✓ src/paperclip-agents.js visible
  - [ ] ✓ .env.example in root
  - [ ] ✓ lovable.config.json in root
- [ ] Check file paths match expected structure
- [ ] No errors in file explorer

---

## Phase 3: Environment Configuration

### 3.1 Create .env File

- [ ] In Lovable file explorer, right-click root → "New File"
- [ ] Name it exactly: `.env`
- [ ] Copy content from `.env.example`
- [ ] Do NOT commit this file

### 3.2 Configure Paperclip Connection

- [ ] In `.env`, locate: `PAPERCLIP_API_URL=`
- [ ] Determine correct URL:
  - [ ] **Local Paperclip**: `http://127.0.0.1:3100/api`
  - [ ] **Remote Paperclip**: `https://paperclip.yourdomain.com/api`
  - [ ] **Lovable Tunnel**: `http://localhost:3100/api`
- [ ] Update `PAPERCLIP_API_URL` with correct value
- [ ] Verify Company ID is set:
  - [ ] `PAPERCLIP_COMPANY_ID=a8ae11d3-b083-44a5-a7e3-51875169b929`
  - [ ] Or replace with your actual Company ID

### 3.3 Configure Rafo-B Settings

- [ ] Set `RAFO_B_ENVIRONMENT`:
  - [ ] For dev: `development`
  - [ ] For staging: `staging`
  - [ ] For prod: `production`
- [ ] Set `RAFO_B_API_PORT`:
  - [ ] Default: `3000`
  - [ ] Can change if port unavailable

### 3.4 Configure Optional API Keys

- [ ] **OpenAI** (if using AI features):
  - [ ] `OPENAI_API_KEY=sk-...`
  - [ ] Get from https://platform.openai.com/api-keys

- [ ] **Airwallex** (for payment processing):
  - [ ] `AIRWALLEX_API_KEY=your-key`
  - [ ] `AIRWALLEX_CLIENT_ID=your-client-id`
  - [ ] `AIRWALLEX_ENVIRONMENT=sandbox` (or production)

- [ ] **Database** (if using database):
  - [ ] `DB_HOST=localhost`
  - [ ] `DB_PORT=5432`
  - [ ] `DB_NAME=rafo_b_dev`
  - [ ] `DB_USER=postgres`
  - [ ] `DB_PASSWORD=yourpassword`

### 3.5 Configure Logging

- [ ] Set `LOG_LEVEL`:
  - [ ] For debugging: `debug`
  - [ ] For normal operation: `info`
  - [ ] For minimal logs: `warn`
- [ ] Set `NODE_ENV`:
  - [ ] For development: `development`
  - [ ] For production: `production`

### 3.6 Save Configuration

- [ ] Save `.env` file (Ctrl+S or Cmd+S)
- [ ] Verify file appears in file explorer
- [ ] Do NOT commit or sync this file
- [ ] Note: Lovable should exclude `.env` by default

---

## Phase 4: Dependency Installation

### 4.1 Open Lovable Terminal

- [ ] In Lovable, click "Terminal" or "Console"
- [ ] Verify terminal opens at project root
- [ ] Check current directory: `pwd`
  - [ ] Should show project path
- [ ] List files: `ls -la`
  - [ ] Should show package.json and src/

### 4.2 Install Dependencies

- [ ] Run: `npm install`
- [ ] Wait for installation to complete
- [ ] Watch for output:
  ```
  added 46 packages in 5s
  ```
- [ ] Verify no errors (only warnings are OK)

### 4.3 Verify Installation

- [ ] Run: `npm list --depth=0`
- [ ] Should show all 6 main dependencies:
  - [ ] @paperclipai/sdk@0.1.0
  - [ ] axios@1.6.0
  - [ ] dotenv@16.3.1
  - [ ] express@4.18.2
  - [ ] node-fetch@3.3.1
  - [ ] uuid@9.0.0

### 4.4 Check Node Version

- [ ] Run: `node --version`
- [ ] Should be v18.x.x or higher
- [ ] If lower, request Node.js upgrade in Lovable

### 4.5 Verify Environment Loading

- [ ] Run: `node -e "console.log(process.env.PAPERCLIP_API_URL)"`
- [ ] Should output your configured URL
- [ ] Not the default, but your actual URL

---

## Phase 5: Initial Server Start

### 5.1 Start Development Server

- [ ] In terminal, run: `npm run dev`
- [ ] Watch for startup output:
  ```
  ╔════════════════════════════════════════╗
  ║  Rafo-B + Paperclip Integration       ║
  ║  Server running on port 3000           ║
  ╚════════════════════════════════════════╝
  ```
- [ ] Verify no error messages
- [ ] Server should listen without issues

### 5.2 Check Lovable Preview

- [ ] In Lovable, look for preview pane
- [ ] Should show preview URL (localhost:3000)
- [ ] Click preview URL to open application

### 5.3 First Health Check

- [ ] Open new terminal tab (keep server running)
- [ ] Run: `curl http://localhost:3000/health`
- [ ] Should return JSON:
  ```json
  {
    "status": "ok",
    "timestamp": "2026-03-22T10:00:00.000Z",
    "paperclip": "http://127.0.0.1:3100/api",
    "company": "a8ae11d3-b083-44a5-a7e3-51875169b929"
  }
  ```
- [ ] Status should be "ok"

### 5.4 Check API Documentation

- [ ] Run: `curl http://localhost:3000/docs`
- [ ] Should return endpoint list
- [ ] Verify all 6+ endpoints listed
- [ ] No error messages

### 5.5 Keep Server Running

- [ ] Leave server running in terminal
- [ ] Keep terminal visible for logs
- [ ] Note any error messages for troubleshooting

---

## Phase 6: Testing API Connectivity

### 6.1 Test Health Endpoint

```bash
curl -X GET http://localhost:3000/health
```

- [ ] Request completes without timeout
- [ ] Response includes "status": "ok"
- [ ] Timestamp is current
- [ ] Paperclip API URL is correct

### 6.2 Test Documentation Endpoint

```bash
curl -X GET http://localhost:3000/docs
```

- [ ] Returns JSON with endpoint list
- [ ] Includes title: "Rafo-B + Paperclip API"
- [ ] Lists 6 endpoints minimum

### 6.3 Test Agent List Endpoint (Critical)

```bash
curl -X GET http://localhost:3000/agents
```

- [ ] Request completes without timeout
- [ ] Response includes "total" count
- [ ] Shows "statuses" object
- [ ] Lists agents array (not empty if agents exist)

**If fails with connection error:**
- [ ] Check Paperclip is running: `curl http://127.0.0.1:3100/api/health`
- [ ] Check `PAPERCLIP_API_URL` in .env
- [ ] Verify network connectivity
- [ ] Check firewall settings

### 6.4 Test Get Specific Agent

- [ ] Get an agent ID from `/agents` response
- [ ] Run:
  ```bash
  curl -X GET http://localhost:3000/agents/{agentId}
  ```
- [ ] Response should show agent details
- [ ] No error messages

### 6.5 Test Task Assignment

```bash
curl -X POST http://localhost:3000/agents/{agentId}/task \
  -H "Content-Type: application/json" \
  -d '{"task": "Test task", "priority": "normal"}'
```

- [ ] Request succeeds
- [ ] Response shows success: true
- [ ] Task status is "pending"
- [ ] Returns assigned timestamp

### 6.6 Test Transfer Creation

```bash
curl -X POST http://localhost:3000/transfers \
  -H "Content-Type: application/json" \
  -d '{
    "fromUserId": "test-user",
    "toCountry": "PH",
    "amount": 100,
    "currency": "ILS"
  }'
```

- [ ] Request completes
- [ ] Response shows "success": true
- [ ] Transfer has unique ID (TXN-*)
- [ ] Status is "pending_approval"
- [ ] Agents assigned for processing

---

## Phase 7: Agent Management (Optional)

### 7.1 Check Agent Status

- [ ] In terminal (separate tab), run:
  ```bash
  node src/paperclip-agents.js status
  ```
- [ ] Should display status report
- [ ] Shows total agent count
- [ ] Shows status breakdown (idle, running, error)
- [ ] No connection errors

### 7.2 Setup Rafo-B Agents (If Needed)

- [ ] Run:
  ```bash
  node src/paperclip-agents.js setup
  ```
- [ ] Wait for setup to complete
- [ ] Should show creation messages for each agent:
  - [ ] COO - Operations
  - [ ] CTO - Technology
  - [ ] CFO - Finance
  - [ ] CMO - Marketing
  - [ ] CLO - Regulatory & Compliance
- [ ] No errors during setup

### 7.3 Verify Agent Setup

- [ ] Run status again:
  ```bash
  node src/paperclip-agents.js status
  ```
- [ ] Agent count should increase
- [ ] All C-Level agents should show as created
- [ ] Status report shows new agents

---

## Phase 8: Deployment Preparation

### 8.1 Test Production Build

- [ ] Ensure all environment variables set:
  ```bash
  env | grep PAPERCLIP
  ```
- [ ] Should show your configured variables
- [ ] Not showing defaults

### 8.2 Test with Different Configuration

- [ ] Backup current `.env`
- [ ] Create `.env.production`:
  ```env
  RAFO_B_ENVIRONMENT=production
  NODE_ENV=production
  LOG_LEVEL=info
  ```
- [ ] Start server with production env:
  ```bash
  export NODE_ENV=production
  npm run dev
  ```
- [ ] Verify server starts and works
- [ ] Check logs (should have fewer debug messages)

### 8.3 Build Docker Image (Optional)

If deploying with Docker:

- [ ] Create `Dockerfile`:
  ```dockerfile
  FROM node:18-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm install --omit=dev
  COPY src/ ./src/
  EXPOSE 3000
  CMD ["npm", "run", "dev"]
  ```
- [ ] Build: `docker build -t paperclip-rafo-b .`
- [ ] Test: `docker run -p 3000:3000 --env-file .env paperclip-rafo-b`
- [ ] Verify runs successfully

### 8.4 Export from Lovable

- [ ] In Lovable, click "Export"
- [ ] Choose format:
  - [ ] ZIP (for backup)
  - [ ] Docker (for containerized deployment)
  - [ ] Source (for git)
- [ ] Download exported files
- [ ] Store backup securely

---

## Phase 9: Post-Setup Verification

### 9.1 Complete Verification Checklist

- [ ] Server starts with `npm run dev`
- [ ] Health check returns "ok"
- [ ] API docs endpoint works
- [ ] Agent list endpoint connects to Paperclip
- [ ] Can view specific agent details
- [ ] Can create a transfer (triggers agents)
- [ ] Agent management CLI works
- [ ] Environment variables loaded correctly
- [ ] No console errors
- [ ] All 6 dependencies installed
- [ ] Node.js version is 18+

### 9.2 System Health Check

```bash
#!/bin/bash
# Run this script to verify all systems

echo "=== Health Check ==="
curl -s http://localhost:3000/health | jq .

echo -e "\n=== Agent List ==="
curl -s http://localhost:3000/agents | jq '.total'

echo -e "\n=== Dependencies ==="
npm list --depth=0

echo -e "\n=== Node Version ==="
node --version
```

- [ ] Save as `healthcheck.sh`
- [ ] Run: `bash healthcheck.sh`
- [ ] All checks pass

### 9.3 Documentation Review

- [ ] Review `LOVABLE_MIGRATION_GUIDE.md`
  - [ ] All steps completed
  - [ ] No outstanding issues
- [ ] Review `README.md`
  - [ ] Understand API endpoints
  - [ ] Know agent commands
- [ ] Review `lovable.config.json`
  - [ ] Environment variables defined
  - [ ] Endpoints documented
  - [ ] Commands available

### 9.4 Team Onboarding

If sharing with team:

- [ ] Document Paperclip API URL
- [ ] Share Lovable project link
- [ ] Provide .env template (without secrets)
- [ ] Explain how to:
  - [ ] Start server
  - [ ] Access API endpoints
  - [ ] Manage agents
  - [ ] Create transfers
- [ ] Create team guidelines for API usage

---

## Phase 10: Troubleshooting & Support

### 10.1 Common Issues Resolved

| Issue | Solution | ✓ |
|-------|----------|---|
| Port 3000 already in use | Change port in .env: `RAFO_B_API_PORT=3001` | - |
| Paperclip API not found | Verify Paperclip running: `curl http://127.0.0.1:3100/api/health` | - |
| Module not found | Run `npm install` again | - |
| .env not loading | Verify .env in project root, restart server | - |
| Node version too old | Request Node 18+ in Lovable settings | - |

### 10.2 Debug Mode

If troubleshooting:

- [ ] Enable debug logging:
  ```env
  LOG_LEVEL=debug
  DEBUG=*
  ```
- [ ] Start server with detailed output:
  ```bash
  NODE_DEBUG=express npm run dev
  ```
- [ ] Check logs for specific errors
- [ ] Review network requests in browser dev tools

### 10.3 Support Resources

- [ ] Paperclip docs: https://docs.paperclip.dev
- [ ] Lovable help: https://lovable.dev/help
- [ ] Express docs: https://expressjs.com
- [ ] GitHub Issues (if applicable)

---

## Final Sign-Off

When all items checked:

- [ ] Project successfully imported to Lovable ✅
- [ ] All dependencies installed ✅
- [ ] Environment configured correctly ✅
- [ ] Server starts without errors ✅
- [ ] API endpoints responding ✅
- [ ] Paperclip connection verified ✅
- [ ] Agent management working ✅
- [ ] Ready for development/deployment ✅

**Status**: Ready for Production ✅

---

**Checklist Version**: 1.0
**Last Updated**: March 22, 2026
**Completion Target**: All items checked before going live
