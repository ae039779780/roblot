# Lovable.dev Migration Guide: Paperclip + Rafo-B Project

**Project**: Paperclip + Rafo-B Integration
**Type**: Node.js Express API + AI Agent Orchestration
**Target Environment**: Lovable.dev (Web-based IDE)
**Status**: Ready for Import

---

## Table of Contents

1. [Pre-Migration Checklist](#pre-migration-checklist)
2. [Files to Upload](#files-to-upload)
3. [Import Instructions](#import-instructions)
4. [Environment Configuration](#environment-configuration)
5. [Project Setup in Lovable](#project-setup-in-lovable)
6. [Running the Development Server](#running-the-development-server)
7. [Accessing the Application](#accessing-the-application)
8. [Troubleshooting](#troubleshooting)
9. [Post-Migration Verification](#post-migration-verification)

---

## Pre-Migration Checklist

Before importing to Lovable.dev, verify the following:

- [ ] You have a Lovable.dev account
- [ ] You have access to the Paperclip API instance (http://127.0.0.1:3100)
- [ ] You have all required API keys (OpenAI, Airwallex, etc.)
- [ ] Node.js 18+ is available in your Lovable workspace
- [ ] You've backed up the current project
- [ ] All environment variables are documented

---

## Files to Upload

### Core Project Structure

```
paperclip-rafo-b/
├── src/
│   ├── server.js                 # Express API server (main entry point)
│   └── paperclip-agents.js       # Agent management CLI
├── package.json                  # Project dependencies & scripts
├── .env.example                  # Environment template (reference only)
└── .env                          # ⚠️  Create with your actual values
```

### What to Upload to Lovable

1. **package.json** - Project dependencies and npm scripts
2. **src/server.js** - Main Express server application
3. **src/paperclip-agents.js** - Agent management utilities
4. **.env.example** - Environment variables template (for reference)

**Do NOT upload:**
- `.git/` - Git metadata
- `node_modules/` - Will be installed via npm
- `.env` with sensitive data - Create fresh in Lovable

---

## Import Instructions

### Step 1: Prepare Files for Upload

Create a clean project structure to import:

```bash
mkdir -p lovable-import/src
cp package.json lovable-import/
cp .env.example lovable-import/
cp src/server.js lovable-import/src/
cp src/paperclip-agents.js lovable-import/src/
```

### Step 2: Upload to Lovable.dev

1. **Create New Project in Lovable**
   - Go to https://lovable.dev
   - Click "New Project"
   - Choose "Import Existing Project"

2. **Upload Project Files**
   - Upload the `lovable-import/` directory
   - Or drag and drop files into the Lovable file explorer:
     - `package.json`
     - `src/server.js`
     - `src/paperclip-agents.js`
     - `.env.example`

3. **Verify Structure in Lovable**
   - File tree should show:
     ```
     package.json
     src/
       ├── server.js
       └── paperclip-agents.js
     .env.example
     ```

---

## Environment Configuration

### Step 1: Create .env File in Lovable

In the Lovable file explorer, create a new file named `.env`:

```env
# Paperclip Configuration
PAPERCLIP_API_URL=http://127.0.0.1:3100/api
PAPERCLIP_COMPANY_ID=a8ae11d3-b083-44a5-a7e3-51875169b929

# Rafo-B Configuration
RAFO_B_ENVIRONMENT=development
RAFO_B_API_PORT=3000

# OpenAI / Sora API
OPENAI_API_KEY=your-key-here

# Airwallex Integration
AIRWALLEX_API_KEY=your-key
AIRWALLEX_CLIENT_ID=your-client-id
AIRWALLEX_ENVIRONMENT=sandbox

# Database (if needed)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=rafo_b_dev
DB_USER=postgres
DB_PASSWORD=postgres

# Logging
LOG_LEVEL=debug
NODE_ENV=development
```

### Step 2: Update Critical Variables

Replace the following with your actual values:

| Variable | Source | Example |
|----------|--------|---------|
| `PAPERCLIP_API_URL` | Paperclip server location | `http://127.0.0.1:3100/api` |
| `PAPERCLIP_COMPANY_ID` | Your Paperclip company ID | `a8ae11d3-b083-44a5-a7e3-51875169b929` |
| `OPENAI_API_KEY` | OpenAI console | `sk-proj-...` |
| `AIRWALLEX_API_KEY` | Airwallex dashboard | `YOUR_KEY` |
| `AIRWALLEX_CLIENT_ID` | Airwallex dashboard | `YOUR_CLIENT_ID` |

### Step 3: Configure for Lovable Environment

The Paperclip API URL requires special handling in Lovable:

**Option A: Local Paperclip (Development)**
```env
PAPERCLIP_API_URL=http://127.0.0.1:3100/api
```
*Note: Only works if Paperclip runs on the same machine/network*

**Option B: Remote Paperclip (Production)**
```env
PAPERCLIP_API_URL=https://paperclip.yourdomain.com/api
```

**Option C: Lovable Tunneling**
If using Lovable's preview tunnel:
```env
PAPERCLIP_API_URL=http://localhost:3100/api
```
*Requires port forwarding through Lovable*

---

## Project Setup in Lovable

### Step 1: Install Dependencies

In the Lovable terminal:

```bash
npm install
```

This will install:
- `express` (4.18.2) - Web framework
- `dotenv` (16.3.1) - Environment variables
- `node-fetch` (3.3.1) - HTTP requests
- `axios` (1.6.0) - HTTP client
- `uuid` (9.0.0) - ID generation

**Expected output:**
```
added 46 packages in 5s
```

### Step 2: Verify Installation

Check that all dependencies installed correctly:

```bash
npm list --depth=0
```

Should show:
```
paperclip-rafo-b@1.0.0
├── @paperclipai/sdk@0.1.0
├── axios@1.6.0
├── dotenv@16.3.1
├── express@4.18.2
├── node-fetch@3.3.1
└── uuid@9.0.0
```

### Step 3: Check Node Version

Verify your Lovable environment has Node.js 18+:

```bash
node --version
```

Should output: `v18.x.x` or higher

---

## Running the Development Server

### Step 1: Start the Server

In the Lovable terminal:

```bash
npm run dev
```

**Expected output:**
```
╔════════════════════════════════════════╗
║  Rafo-B + Paperclip Integration       ║
║  Server running on port 3000           ║
╚════════════════════════════════════════╝

Endpoints:
  GET  http://localhost:3000/health
  GET  http://localhost:3000/docs
  GET  http://localhost:3000/agents
  POST http://localhost:3000/transfers

Paperclip API: http://127.0.0.1:3100/api
Company ID: a8ae11d3-b083-44a5-a7e3-51875169b929

Press Ctrl+C to stop
```

### Step 2: Alternative Commands

If `npm run dev` doesn't work, start directly:

```bash
node src/server.js
```

Or with custom port:

```bash
RAFO_B_API_PORT=3000 node src/server.js
```

### Step 3: Keep Server Running

For continuous development, use Lovable's built-in process manager or keep a terminal tab open.

---

## Accessing the Application

### Available Endpoints

Once the server is running, access these endpoints:

#### 1. Health Check
```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-03-22T10:00:00.000Z",
  "paperclip": "http://127.0.0.1:3100/api",
  "company": "a8ae11d3-b083-44a5-a7e3-51875169b929"
}
```

#### 2. API Documentation
```bash
curl http://localhost:3000/docs
```

Returns full API endpoint listing and descriptions.

#### 3. List All Agents
```bash
curl http://localhost:3000/agents
```

Response:
```json
{
  "total": 59,
  "statuses": {
    "idle": 58,
    "running": 1
  },
  "agents": [
    {
      "id": "agent-id",
      "name": "CEO",
      "role": "ceo",
      "status": "idle"
    },
    ...
  ],
  "timestamp": "2026-03-22T10:00:00.000Z"
}
```

#### 4. Get Specific Agent
```bash
curl http://localhost:3000/agents/{agentId}
```

#### 5. Assign Task to Agent
```bash
curl -X POST http://localhost:3000/agents/{agentId}/task \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Process KYC verification",
    "deadline": "2026-03-25",
    "priority": "high"
  }'
```

#### 6. Wake/Restart Agent
```bash
curl -X POST http://localhost:3000/agents/{agentId}/wake
```

#### 7. Create Transfer (Main Feature)
```bash
curl -X POST http://localhost:3000/transfers \
  -H "Content-Type: application/json" \
  -d '{
    "fromUserId": "user123",
    "toCountry": "PH",
    "amount": 500,
    "currency": "ILS",
    "purpose": "remittance"
  }'
```

Response:
```json
{
  "success": true,
  "transfer": {
    "id": "TXN-1234567890",
    "fromUserId": "user123",
    "toCountry": "PH",
    "amount": 500,
    "currency": "ILS",
    "status": "pending_approval",
    "agents": [
      {
        "role": "compliance_check",
        "agentId": "compliance-agent-id",
        "status": "pending"
      },
      {
        "role": "process_transfer",
        "agentId": "transfer-agent-id",
        "status": "pending"
      }
    ]
  },
  "message": "Transfer created and assigned to agents for processing"
}
```

### Access via Lovable Preview

In Lovable's preview pane, you'll see:
- A preview URL (e.g., `http://localhost:3000`)
- Links to test endpoints
- Real-time server output

---

## Troubleshooting

### Issue: Dependencies Won't Install

**Error**: `npm ERR! code ERESOLVE`

**Solution**:
```bash
npm install --legacy-peer-deps
```

Or upgrade npm:
```bash
npm install -g npm@latest
```

---

### Issue: Paperclip API Connection Failed

**Error**: `Failed to get agents: connect ECONNREFUSED 127.0.0.1:3100`

**Cause**: Paperclip server not running or unreachable.

**Solutions**:
1. **Check if Paperclip is running**:
   ```bash
   curl http://127.0.0.1:3100/api/health
   ```

2. **Update API URL** if using remote instance:
   ```env
   PAPERCLIP_API_URL=https://paperclip-prod.example.com/api
   ```

3. **Use port forwarding** if Paperclip is on another machine:
   ```bash
   ssh -L 3100:localhost:3100 user@paperclip-server
   ```

---

### Issue: Port 3000 Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Use a different port
RAFO_B_API_PORT=3001 npm run dev
```

Or kill the existing process:
```bash
lsof -i :3000
kill -9 <PID>
npm run dev
```

---

### Issue: Environment Variables Not Loading

**Error**: `undefined API key` or `Cannot read property of undefined`

**Solutions**:
1. Verify `.env` file exists in project root
2. Check file name is exactly `.env` (not `.env.example`)
3. Restart the server after creating/editing `.env`
4. Verify no trailing/leading spaces in values

---

### Issue: Paperclip Agent Management Commands

**To run agent setup in Lovable**:
```bash
node src/paperclip-agents.js setup
```

**To check agent status**:
```bash
node src/paperclip-agents.js status
```

**To create a new agent**:
```bash
node src/paperclip-agents.js create "Agent Name" role parent-id "Goal"
```

---

## Post-Migration Verification

### Checklist

After setup, verify everything is working:

#### 1. Server Started
- [ ] Terminal shows "Server running on port 3000"
- [ ] No error messages in logs
- [ ] Server listens without warnings

#### 2. Health Check Passes
```bash
curl http://localhost:3000/health
```
- [ ] Returns status "ok"
- [ ] Shows correct Paperclip API URL
- [ ] Shows correct Company ID

#### 3. API Documentation Loads
```bash
curl http://localhost:3000/docs | jq .
```
- [ ] Returns endpoint listing
- [ ] 6+ endpoints listed

#### 4. Can Connect to Paperclip
```bash
curl http://localhost:3000/agents
```
- [ ] Returns agent list (not error)
- [ ] Shows agent count > 0
- [ ] Response includes timestamp

#### 5. Agent Management Works
```bash
node src/paperclip-agents.js status
```
- [ ] Shows agent status report
- [ ] No connection errors
- [ ] Displays C-Level team

#### 6. Environment Variables Set
```bash
node -e "console.log(process.env.PAPERCLIP_API_URL)"
```
- [ ] Outputs your configured API URL
- [ ] Not showing defaults

#### 7. Test API Calls
```bash
# Create a test transfer
curl -X POST http://localhost:3000/transfers \
  -H "Content-Type: application/json" \
  -d '{"fromUserId":"test123","toCountry":"PH","amount":100}'
```
- [ ] Returns success response
- [ ] Creates transfer record
- [ ] Assigns agents properly

---

## Lovable-Specific Features

### Using Lovable's Built-in Terminal

```bash
# Clear screen
clear

# Run multiple commands
npm install && npm run dev

# View logs
tail -f logs/app.log  # if logging configured
```

### Using Lovable's File Explorer

1. Right-click on folder → "New File"
2. Create `.env` with your variables
3. Edit files directly in Lovable editor

### Debugging in Lovable

Enable debug logging:
```env
LOG_LEVEL=debug
DEBUG=*
```

Then run:
```bash
npm run dev 2>&1 | tee server.log
```

View logs in Lovable's output panel.

---

## Deployment from Lovable

### Option 1: Deploy to Lovable Hosting

1. In Lovable, click "Deploy"
2. Select "Deploy to Lovable Hosting"
3. Configure environment variables in deployment settings
4. Click "Deploy"

### Option 2: Export and Deploy Elsewhere

1. In Lovable, click "Export Project"
2. Download as ZIP
3. Upload to your hosting (Heroku, Railway, Vercel, AWS, etc.)

### Option 3: Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY src/ ./src/

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

Build and deploy:
```bash
docker build -t paperclip-rafo-b .
docker run -p 3000:3000 --env-file .env paperclip-rafo-b
```

---

## Next Steps

1. **Import project to Lovable** using instructions above
2. **Configure environment variables** with your API keys
3. **Install dependencies** with `npm install`
4. **Start development server** with `npm run dev`
5. **Test endpoints** with curl or Lovable's built-in HTTP client
6. **Run agent setup** if needed: `npm run paperclip:agents setup`
7. **Verify all systems** using the checklist above

---

## Support & Additional Resources

- **Paperclip Documentation**: [docs.paperclip.dev](https://docs.paperclip.dev)
- **Lovable.dev Help**: [lovable.dev/help](https://lovable.dev/help)
- **Express.js Docs**: [expressjs.com](https://expressjs.com)
- **Project README**: See `README.md` in project root

---

**Last Updated**: March 22, 2026
**Migration Guide Version**: 1.0
**Status**: Ready for Production Import ✅
