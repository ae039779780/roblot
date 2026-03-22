# Lovable.dev Quick Start (5-Minute Setup)

Fast-track guide to get Paperclip + Rafo-B running in Lovable.dev

---

## 1️⃣ Upload Files (1 min)

Upload these 5 files to your Lovable project:

```
✓ package.json
✓ src/server.js
✓ src/paperclip-agents.js
✓ .env.example
✓ lovable.config.json
```

---

## 2️⃣ Create .env (1 min)

Create new file: `.env`

Copy and fill in:
```env
PAPERCLIP_API_URL=http://127.0.0.1:3100/api
PAPERCLIP_COMPANY_ID=a8ae11d3-b083-44a5-a7e3-51875169b929
RAFO_B_ENVIRONMENT=development
RAFO_B_API_PORT=3000
OPENAI_API_KEY=your-key-here
NODE_ENV=development
```

⚠️ **Do not commit this file!**

---

## 3️⃣ Install (1 min)

In terminal:
```bash
npm install
```

Wait for: `added 46 packages`

---

## 4️⃣ Start Server (1 min)

```bash
npm run dev
```

See:
```
Server running on port 3000
```

---

## 5️⃣ Test It (1 min)

In new terminal:
```bash
curl http://localhost:3000/health
```

Should return:
```json
{
  "status": "ok",
  "paperclip": "http://127.0.0.1:3100/api"
}
```

✅ **You're live!**

---

## Key Endpoints

```bash
# List agents
curl http://localhost:3000/agents

# Health check
curl http://localhost:3000/health

# API docs
curl http://localhost:3000/docs

# Create transfer
curl -X POST http://localhost:3000/transfers \
  -H "Content-Type: application/json" \
  -d '{"fromUserId":"user1","toCountry":"PH","amount":100}'
```

---

## Useful Commands

```bash
# Check agent status
node src/paperclip-agents.js status

# Setup all agents
node src/paperclip-agents.js setup

# Create new agent
node src/paperclip-agents.js create "Agent" role parent-id "goal"

# Test connection
curl http://localhost:3000/health

# View logs
npm run dev  # Shows live logs
```

---

## Environment Variables

| Variable | Default | Required |
|----------|---------|----------|
| `PAPERCLIP_API_URL` | http://127.0.0.1:3100/api | ✅ Yes |
| `PAPERCLIP_COMPANY_ID` | a8ae...b929 | ✅ Yes |
| `RAFO_B_API_PORT` | 3000 | ❌ No |
| `OPENAI_API_KEY` | - | ❌ No |
| `NODE_ENV` | development | ❌ No |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Port 3000 in use | `RAFO_B_API_PORT=3001 npm run dev` |
| Paperclip won't connect | `curl http://127.0.0.1:3100/api/health` |
| npm install fails | `npm install --legacy-peer-deps` |
| .env not working | Restart server, verify file in root |

---

## File Sizes

- package.json: 760 B
- server.js: 6.7 KB
- paperclip-agents.js: 8.1 KB
- Total: ~20 KB

---

## Next Steps

1. ✅ Upload files to Lovable
2. ✅ Create .env with your keys
3. ✅ Run `npm install`
4. ✅ Run `npm run dev`
5. ✅ Test health endpoint
6. 🔄 Develop your features
7. 🚀 Deploy to production

---

## Architecture at a Glance

```
Lovable.dev
    ↓
npm run dev (port 3000)
    ↓
Express Server
    ├→ GET /agents
    ├→ POST /transfers
    └→ GET /health
    ↓
Paperclip API (port 3100)
    ├→ List agents
    ├→ Create tasks
    └→ Wake agents
```

---

## Need Help?

- **Paperclip Issues**: Check http://127.0.0.1:3100/api/health
- **Port Issues**: Change `RAFO_B_API_PORT` in .env
- **Missing Dependencies**: Run `npm install` again
- **API Issues**: Check logs in terminal running `npm run dev`

---

**Time to Live**: ~5 minutes ⏱️

**Status**: Production Ready ✅
