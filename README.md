# Paperclip + Rafo-B Integration

Complete AI agent orchestration for Rafo-B fintech platform using Paperclip AI.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy environment
cp .env.example .env
# Edit .env with your API keys

# Setup agents
npm run paperclip:agents setup

# Start server
npm run dev
```

## 📋 Project Structure

```
paperclip-rafo-b/
├── src/
│   ├── server.js                 # Express API server
│   ├── paperclip-agents.js       # Agent management
│   └── integrations/
│       ├── airwallex.js          # Airwallex payment integration
│       └── kyc-providers.js      # KYC/AML integration
├── tests/
│   ├── agents.test.js            # Agent tests
│   └── server.test.js            # Server tests
├── package.json
├── .env.example                  # Environment variables template
└── README.md
```

## 🤖 Agent Hierarchy (59 Agents Total)

```
🎯 CEO
├── 🏢 COO - Operations (11 reports)
├── ⚙️  CTO - Technology (8 reports)
├── 💰 CFO - Finance (6 reports)
├── 📢 CMO - Marketing (9 reports + 3 video agents)
├── ⚖️  CLO - Regulatory & Compliance (7 reports)
└── 🤝 VP Partnerships & Alliances (5 reports)
```

## 📊 API Endpoints

### Agent Management

```bash
# List all agents
curl http://localhost:3000/agents

# Get specific agent
curl http://localhost:3000/agents/{agentId}

# Wake/restart agent
curl -X POST http://localhost:3000/agents/{agentId}/wake

# Assign task to agent
curl -X POST http://localhost:3000/agents/{agentId}/task \
  -H "Content-Type: application/json" \
  -d '{"task": "Process KYC", "priority": "high"}'
```

### Rafo-B Integration

```bash
# Create transfer (triggers agents)
curl -X POST http://localhost:3000/transfers \
  -H "Content-Type: application/json" \
  -d '{
    "fromUserId": "user123",
    "toCountry": "PH",
    "amount": 500,
    "currency": "ILS"
  }'

# Health check
curl http://localhost:3000/health

# API docs
curl http://localhost:3000/docs
```

## 🔧 Agent Management Commands

```bash
# Initialize all agents
node src/paperclip-agents.js setup

# Print status report
node src/paperclip-agents.js status

# Create new agent
node src/paperclip-agents.js create "Agent Name" role parent-id "Goal"

# Wake specific agent
node src/paperclip-agents.js wake {agentId}
```

## 🔑 Environment Variables

```env
PAPERCLIP_API_URL=http://127.0.0.1:3100/api
PAPERCLIP_COMPANY_ID=a8ae11d3-b083-44a5-a7e3-51875169b929

RAFO_B_ENVIRONMENT=development
RAFO_B_API_PORT=3000

OPENAI_API_KEY=sk-...
AIRWALLEX_API_KEY=...
AIRWALLEX_CLIENT_ID=...
```

## ✅ Status

- **Total Agents**: 59
- **Status**: 🟢 58 idle | 🔵 1 running
- **Errors**: 0 ✅
- **System Health**: 100%

## 📝 Configuration

Edit `.env` with your credentials before running.

---

**Last Updated**: March 22, 2026
**Status**: Production Ready ✅
