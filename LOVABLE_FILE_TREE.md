# Lovable.dev Import File Tree

Complete directory structure for importing Paperclip + Rafo-B into Lovable.dev

---

## Required Files for Import

```
paperclip-rafo-b/
├── package.json                          # ⭐ REQUIRED - Project manifest
├── src/
│   ├── server.js                         # ⭐ REQUIRED - Express server
│   └── paperclip-agents.js               # ⭐ REQUIRED - Agent management
├── .env.example                          # ⭐ REQUIRED - Env template
└── lovable.config.json                   # ⭐ OPTIONAL - Lovable config
```

---

## Detailed File Descriptions

### 1. package.json

**Purpose**: Project manifest with dependencies and npm scripts

**Size**: ~760 bytes

**Key Content**:
- Project name and version
- npm scripts (dev, test, lint, agents)
- Dependencies (express, dotenv, node-fetch, axios, uuid)
- Node.js version requirement (>=18.0.0)

**Upload**: Yes
**Commit to Git**: Yes
**Include in Build**: Yes

---

### 2. src/server.js

**Purpose**: Main Express API server

**Size**: ~6.7 KB

**Key Features**:
- Express.js server listening on port 3000
- Paperclip API integration endpoints
- Rafo-B transfer processing
- Agent management (list, detail, task, wake)
- Health check and documentation endpoints

**Upload**: Yes
**Commit to Git**: Yes
**Include in Build**: Yes

**Critical Functions**:
```javascript
GET  /agents              - List all agents
GET  /agents/:id         - Get specific agent
POST /agents/:id/task    - Assign task to agent
POST /agents/:id/wake    - Wake/restart agent
POST /transfers          - Create transfer
GET  /health             - Health check
GET  /docs               - API documentation
```

---

### 3. src/paperclip-agents.js

**Purpose**: Command-line interface for agent management

**Size**: ~8.1 KB

**Key Features**:
- Agent creation and configuration
- Agent status reporting
- Agent update and wake capabilities
- Status summary and hierarchical reporting

**Upload**: Yes
**Commit to Git**: Yes
**Include in Build**: Yes

**Available Commands**:
```bash
setup   - Initialize all Rafo-B agents
status  - Print agent status report
create  - Create a new agent
wake    - Wake/restart an agent
```

---

### 4. .env.example

**Purpose**: Environment variables template (reference)

**Size**: ~519 bytes

**Content**:
```env
PAPERCLIP_API_URL=http://127.0.0.1:3100/api
PAPERCLIP_COMPANY_ID=a8ae11d3-b083-44a5-a7e3-51875169b929
RAFO_B_ENVIRONMENT=development
RAFO_B_API_PORT=3000
OPENAI_API_KEY=your-key-here
AIRWALLEX_API_KEY=your-key
AIRWALLEX_CLIENT_ID=your-client-id
AIRWALLEX_ENVIRONMENT=sandbox
DB_HOST=localhost
DB_PORT=5432
DB_NAME=rafo_b_dev
DB_USER=postgres
DB_PASSWORD=postgres
LOG_LEVEL=debug
NODE_ENV=development
```

**Upload**: Yes (for reference)
**Commit to Git**: Yes
**Include in Build**: No (template only)
**⚠️ Important**: Do NOT upload actual `.env` file with sensitive data

---

### 5. lovable.config.json

**Purpose**: Lovable.dev configuration (auto-generated/optional)

**Size**: ~4.2 KB

**Contains**:
- Project metadata
- Runtime configuration
- Environment variable definitions
- Available endpoints
- Command definitions
- Build configuration

**Upload**: Yes (optional but helpful)
**Commit to Git**: Yes
**Include in Build**: No

---

## Full Project Import Checklist

### Before Upload to Lovable

- [ ] Extract all 5 files above
- [ ] Verify package.json exists and has correct format
- [ ] Verify src/server.js exists (main entry point)
- [ ] Verify src/paperclip-agents.js exists
- [ ] Verify .env.example exists as template
- [ ] Check lovable.config.json is included
- [ ] Ensure .env with secrets is NOT included
- [ ] Ensure node_modules/ is NOT included
- [ ] Check no .git/ folder is being uploaded

### Upload to Lovable

Option A - Upload as Zip:
1. Create project directory with 5 files above
2. Zip the directory
3. Go to lovable.dev
4. Click "Import Project"
5. Upload the zip file
6. Lovable auto-extracts and detects structure

Option B - Upload Individual Files:
1. Create new project in Lovable
2. Create folders: `src/`
3. Upload each file to its location:
   - `package.json` → root
   - `src/server.js` → src/
   - `src/paperclip-agents.js` → src/
   - `.env.example` → root
   - `lovable.config.json` → root

Option C - Copy/Paste in Lovable Editor:
1. Create new project in Lovable
2. Open file explorer
3. Right-click → "New File"
4. Create each file
5. Copy/paste content from source files

---

## File Structure Visualization

```
📦 paperclip-rafo-b/
│
├─ 📄 package.json
│  ├─ name: paperclip-rafo-b
│  ├─ version: 1.0.0
│  ├─ main: index.js
│  ├─ scripts:
│  │  ├─ dev: node src/server.js
│  │  ├─ test: node --test tests/**/*.test.js
│  │  └─ lint: eslint src
│  └─ dependencies:
│     ├─ @paperclipai/sdk: ^0.1.0
│     ├─ express: ^4.18.2
│     ├─ dotenv: ^16.3.1
│     ├─ node-fetch: ^3.3.1
│     ├─ axios: ^1.6.0
│     └─ uuid: ^9.0.0
│
├─ 📁 src/
│  ├─ 📄 server.js
│  │  ├─ Express server initialization
│  │  ├─ Middleware (express.json)
│  │  ├─ Routes:
│  │  │  ├─ GET /agents
│  │  │  ├─ GET /agents/:id
│  │  │  ├─ POST /agents/:id/task
│  │  │  ├─ POST /agents/:id/wake
│  │  │  ├─ POST /transfers
│  │  │  ├─ GET /health
│  │  │  └─ GET /docs
│  │  ├─ Error handler
│  │  └─ Server listener (port 3000)
│  │
│  └─ 📄 paperclip-agents.js
│     ├─ AGENT_TEMPLATES (cLevel, specialist)
│     ├─ Functions:
│     │  ├─ getAllAgents()
│     │  ├─ createAgent()
│     │  ├─ updateAgent()
│     │  ├─ wakeAgent()
│     │  ├─ getStatusSummary()
│     │  └─ setupRafoBAGents()
│     ├─ CLI interface
│     └─ Module exports
│
├─ 📄 .env.example
│  ├─ PAPERCLIP_API_URL
│  ├─ PAPERCLIP_COMPANY_ID
│  ├─ RAFO_B_ENVIRONMENT
│  ├─ RAFO_B_API_PORT
│  ├─ OPENAI_API_KEY
│  ├─ AIRWALLEX_*
│  ├─ DB_*
│  └─ LOG_LEVEL
│
├─ 📄 lovable.config.json
│  ├─ Project metadata
│  ├─ Runtime configuration
│  ├─ Environment variables schema
│  ├─ Endpoint definitions
│  ├─ Available commands
│  └─ Build & export settings
│
└─ 📄 README.md (existing, included for context)
   ├─ Quick start
   ├─ Project structure
   ├─ Agent hierarchy
   ├─ API endpoints
   ├─ Commands
   └─ Configuration
```

---

## Post-Upload Folder Structure in Lovable

After uploading to Lovable, your file tree should appear as:

```
Lovable File Explorer:
├─ .gitignore
├─ .lovable/
│  └─ config.json
├─ .env.example
├─ lovable.config.json
├─ package.json
├─ README.md
├─ src/
│  ├─ server.js
│  └─ paperclip-agents.js
└─ node_modules/ (after npm install)
   ├─ express/
   ├─ dotenv/
   ├─ node-fetch/
   ├─ axios/
   └─ uuid/
```

---

## File Sizes Summary

| File | Size | Type | Purpose |
|------|------|------|---------|
| package.json | 760 B | JSON | Dependencies manifest |
| src/server.js | 6.7 KB | JavaScript | Express server |
| src/paperclip-agents.js | 8.1 KB | JavaScript | Agent management |
| .env.example | 519 B | Text | Environment template |
| lovable.config.json | 4.2 KB | JSON | Lovable config |
| **TOTAL** | **~20.3 KB** | | |

---

## What NOT to Upload

**Do NOT include these in your Lovable import:**

```
❌ node_modules/            - Will be created by npm install
❌ .git/                    - Git metadata
❌ .env                     - Contains sensitive data! Use .env.example
❌ .DS_Store                - macOS system file
❌ *.log                    - Log files
❌ dist/                    - Built files (not applicable)
❌ build/                   - Build artifacts (not applicable)
❌ tests/                   - Optional (not included in base)
❌ coverage/                - Test coverage (not applicable)
```

---

## Import Process Flow

```
1. Prepare Files
   ├─ Collect 5 required files
   ├─ Remove sensitive data
   └─ Verify file paths

2. Create Lovable Project
   ├─ Go to lovable.dev
   ├─ Click "New Project"
   └─ Choose "Import Existing"

3. Upload Files
   ├─ Option A: Upload ZIP
   ├─ Option B: Upload individual files
   └─ Option C: Copy/paste in editor

4. Configure Project
   ├─ Lovable auto-detects package.json
   ├─ Reads lovable.config.json (if present)
   └─ Shows detected configuration

5. Install Dependencies
   ├─ Terminal: npm install
   ├─ Lovable installs packages
   └─ Creates node_modules/

6. Configure Environment
   ├─ Create .env file in root
   ├─ Copy values from .env.example
   ├─ Fill in actual API keys
   └─ Save without committing

7. Start Development
   ├─ Terminal: npm run dev
   ├─ Server starts on port 3000
   ├─ Access via Lovable preview
   └─ Test endpoints

8. Run Agent Setup (Optional)
   ├─ Terminal: npm run paperclip:agents setup
   ├─ Creates Rafo-B agent hierarchy
   └─ Verify with: npm run paperclip:agents status
```

---

## Lovable File Upload Limits & Notes

**File Size Limits**:
- Individual file: ≤ 100 MB
- Project total: ≤ 500 MB
- node_modules excluded from limit

**Supported File Types**:
- JavaScript (.js)
- JSON (.json)
- Environment (.env, .env.example)
- Text (README.md, etc.)
- YAML (if needed)

**Special Handling**:
- Lovable auto-creates .gitignore
- Binary files may not display in editor
- Large files may have timeout warnings

---

## Verification After Upload

After uploading to Lovable, verify:

```javascript
// 1. Check files appear in explorer
✓ package.json visible
✓ src/ folder created
✓ src/server.js visible
✓ src/paperclip-agents.js visible
✓ .env.example visible
✓ lovable.config.json visible

// 2. Check terminal access
✓ Can open terminal
✓ Can run npm commands
✓ Node.js available

// 3. Check configuration detection
✓ package.json parsed
✓ Scripts recognized
✓ Dependencies listed
```

---

## Quick Reference: File Upload Command

If you have CLI access to Lovable:

```bash
# Copy files to import directory
mkdir -p lovable-import
cp package.json lovable-import/
cp -r src lovable-import/
cp .env.example lovable-import/
cp lovable.config.json lovable-import/

# Create zip for upload
zip -r paperclip-rafo-b-import.zip lovable-import/

# Upload to Lovable
# (Use Lovable web UI or CLI if available)
```

---

**Last Updated**: March 22, 2026
**File Tree Version**: 1.0
**Import Ready**: ✅ Yes
