/**
 * Rafo-B + Paperclip Integration Server
 * Provides REST API for coordinating AI agents with Rafo-B backend
 */

require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.RAFO_B_API_PORT || 3000;

// Middleware
app.use(express.json());

// Configuration
const PAPERCLIP_API = process.env.PAPERCLIP_API_URL || 'http://127.0.0.1:3100/api';
const COMPANY_ID = process.env.PAPERCLIP_COMPANY_ID || 'a8ae11d3-b083-44a5-a7e3-51875169b929';
const AIRWALLEX_API = 'https://api-demo.airwallex.com/api/v1';

// ====================
// PAPERCLIP ENDPOINTS
// ====================

/**
 * GET /agents - List all agents
 */
app.get('/agents', async (req, res) => {
  try {
    const response = await fetch(`${PAPERCLIP_API}/companies/${COMPANY_ID}/agents`);
    const agents = await response.json();

    // Enrich with status summary
    const statuses = {};
    agents.forEach(a => {
      statuses[a.status] = (statuses[a.status] || 0) + 1;
    });

    res.json({
      total: agents.length,
      statuses,
      agents,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /agents/:id - Get specific agent
 */
app.get('/agents/:id', async (req, res) => {
  try {
    const response = await fetch(`${PAPERCLIP_API}/agents/${req.params.id}`);
    const agent = await response.json();
    res.json(agent);
  } catch (error) {
    res.status(404).json({ error: 'Agent not found' });
  }
});

/**
 * POST /agents/:id/task - Assign task to agent
 */
app.post('/agents/:id/task', async (req, res) => {
  const { task, deadline, priority } = req.body;

  if (!task) {
    return res.status(400).json({ error: 'task field required' });
  }

  try {
    // In real implementation, this would store task in database
    // and trigger agent via webhook or direct API call

    res.json({
      success: true,
      agentId: req.params.id,
      task,
      deadline,
      priority: priority || 'normal',
      assignedAt: new Date().toISOString(),
      status: 'pending'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /agents/:id/wake - Wake/restart agent
 */
app.post('/agents/:id/wake', async (req, res) => {
  try {
    const response = await fetch(
      `${PAPERCLIP_API}/agents/${req.params.id}/wake`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      }
    );
    const result = await response.json();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ====================
// RAFO-B INTEGRATION
// ====================

/**
 * POST /transfers - Create transfer via AI agents
 * Coordinates with Paperclip agents to process payment
 */
app.post('/transfers', async (req, res) => {
  const {
    fromUserId,
    toCountry,
    amount,
    currency,
    purpose
  } = req.body;

  try {
    // Validate
    if (!fromUserId || !toCountry || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create transfer record
    const transfer = {
      id: `TXN-${Date.now()}`,
      fromUserId,
      toCountry,
      amount,
      currency: currency || 'ILS',
      purpose: purpose || 'general',
      status: 'pending_approval',
      createdAt: new Date().toISOString(),
      agents: []
    };

    // Get agents that should process this
    const agents = await fetch(`${PAPERCLIP_API}/companies/${COMPANY_ID}/agents`);
    const agentList = await agents.json();

    // Find compliance agent
    const complianceAgent = agentList.find(a =>
      a.name.includes('Compliance') || a.role === 'qa'
    );

    if (complianceAgent) {
      transfer.agents.push({
        role: 'compliance_check',
        agentId: complianceAgent.id,
        status: 'pending'
      });
    }

    // Find transfer agent
    const transferAgent = agentList.find(a =>
      a.name.includes('Transfer') || a.role === 'engineer'
    );

    if (transferAgent) {
      transfer.agents.push({
        role: 'process_transfer',
        agentId: transferAgent.id,
        status: 'pending'
      });
    }

    res.json({
      success: true,
      transfer,
      message: 'Transfer created and assigned to agents for processing'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /health - Health check
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    paperclip: PAPERCLIP_API,
    company: COMPANY_ID
  });
});

/**
 * GET /docs - API documentation
 */
app.get('/docs', (req, res) => {
  res.json({
    title: 'Rafo-B + Paperclip API',
    version: '1.0.0',
    endpoints: [
      {
        method: 'GET',
        path: '/agents',
        description: 'List all Paperclip agents'
      },
      {
        method: 'GET',
        path: '/agents/:id',
        description: 'Get specific agent details'
      },
      {
        method: 'POST',
        path: '/agents/:id/task',
        description: 'Assign task to agent'
      },
      {
        method: 'POST',
        path: '/agents/:id/wake',
        description: 'Wake/restart agent'
      },
      {
        method: 'POST',
        path: '/transfers',
        description: 'Create transfer (triggers agents)'
      },
      {
        method: 'GET',
        path: '/health',
        description: 'Health check'
      }
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({
    error: err.message,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Rafo-B + Paperclip Integration       ║
║  Server running on port ${PORT}           ║
╚════════════════════════════════════════╝

Endpoints:
  GET  http://localhost:${PORT}/health
  GET  http://localhost:${PORT}/docs
  GET  http://localhost:${PORT}/agents
  POST http://localhost:${PORT}/transfers

Paperclip API: ${PAPERCLIP_API}
Company ID: ${COMPANY_ID}

Press Ctrl+C to stop
  `);
});

module.exports = app;
