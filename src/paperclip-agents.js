/**
 * Paperclip Agent Manager for Rafo-B
 * Manages all AI agent creation, configuration, and orchestration
 */

const fetch = require('node-fetch');
const { v4: uuidv4 } = require('uuid');

const PAPERCLIP_API = process.env.PAPERCLIP_API_URL || 'http://127.0.0.1:3100/api';
const COMPANY_ID = process.env.PAPERCLIP_COMPANY_ID || 'a8ae11d3-b083-44a5-a7e3-51875169b929';
const CLAUDE_PATH = '/Users/user/.local/bin/claude';

// Agent configuration templates
const AGENT_TEMPLATES = {
  cLevel: {
    adapterType: 'claude_local',
    adapterConfig: {
      model: 'claude-haiku-4-5-20251001',
      graceSec: 15,
      timeoutSec: 0,
      maxTurnsPerRun: 300,
      dangerouslySkipPermissions: true,
      command: CLAUDE_PATH
    },
    runtimeConfig: {
      heartbeat: {
        enabled: true,
        cooldownSec: 10,
        intervalSec: 3600,
        wakeOnDemand: true,
        maxConcurrentRuns: 1
      }
    }
  },

  specialist: {
    adapterType: 'claude_local',
    adapterConfig: {
      model: 'claude-haiku-4-5-20251001',
      graceSec: 15,
      timeoutSec: 0,
      maxTurnsPerRun: 300,
      dangerouslySkipPermissions: true,
      command: CLAUDE_PATH
    },
    runtimeConfig: {
      heartbeat: {
        enabled: true,
        cooldownSec: 10,
        intervalSec: 1800,
        wakeOnDemand: true,
        maxConcurrentRuns: 2
      }
    }
  }
};

/**
 * Fetch all agents for the company
 */
async function getAllAgents() {
  try {
    const response = await fetch(
      `${PAPERCLIP_API}/companies/${COMPANY_ID}/agents`
    );
    return await response.json();
  } catch (error) {
    console.error('❌ Failed to get agents:', error.message);
    return [];
  }
}

/**
 * Create a new agent
 */
async function createAgent(name, role, reportsTo, goals, template = 'specialist') {
  const config = AGENT_TEMPLATES[template];

  const payload = {
    name,
    role,
    reportsTo,
    goals,
    adapterType: config.adapterType,
    adapterConfig: config.adapterConfig,
    runtimeConfig: config.runtimeConfig
  };

  try {
    const response = await fetch(
      `${PAPERCLIP_API}/companies/${COMPANY_ID}/agents`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();
    console.log(`✅ Created: ${name} | ID: ${result.id} | Status: ${result.status}`);
    return result;
  } catch (error) {
    console.error(`❌ Failed to create ${name}:`, error.message);
    return null;
  }
}

/**
 * Update an agent's configuration
 */
async function updateAgent(agentId, updates) {
  try {
    const response = await fetch(
      `${PAPERCLIP_API}/agents/${agentId}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`❌ Failed to update agent ${agentId}:`, error.message);
    return null;
  }
}

/**
 * Wake/restart an agent
 */
async function wakeAgent(agentId) {
  try {
    const response = await fetch(
      `${PAPERCLIP_API}/agents/${agentId}/wake`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      }
    );
    return await response.json();
  } catch (error) {
    console.error(`⚠️  Failed to wake agent ${agentId}:`, error.message);
    return null;
  }
}

/**
 * Get agent status summary
 */
async function getStatusSummary() {
  const agents = await getAllAgents();
  const statuses = {};
  const roles = {};

  agents.forEach(a => {
    statuses[a.status] = (statuses[a.status] || 0) + 1;
    roles[a.role] = (roles[a.role] || 0) + 1;
  });

  return {
    total: agents.length,
    statuses,
    roles,
    agents
  };
}

/**
 * Setup all Rafo-B agents
 */
async function setupRafoBAGents() {
  console.log('\n🚀 Setting up Rafo-B Agent Hierarchy...\n');

  const agents = await getAllAgents();
  const byName = {};
  agents.forEach(a => {
    byName[a.name] = a;
  });

  // CEO (should already exist)
  const ceo = byName['CEO'];
  if (!ceo) {
    console.error('❌ CEO agent not found. Aborting setup.');
    return;
  }

  console.log(`📍 CEO: ${ceo.id}`);

  // Create structure if missing
  const structure = [
    {
      name: 'COO - Operations',
      role: 'pm',
      reportsTo: ceo.id,
      goals: ['Oversee all operational aspects of Rafo-B'],
      template: 'cLevel'
    },
    {
      name: 'CTO - Technology',
      role: 'cto',
      reportsTo: ceo.id,
      goals: ['Lead technology and engineering efforts'],
      template: 'cLevel'
    },
    {
      name: 'CFO - Finance',
      role: 'cfo',
      reportsTo: ceo.id,
      goals: ['Manage financial operations and compliance'],
      template: 'cLevel'
    },
    {
      name: 'CMO - Marketing',
      role: 'cmo',
      reportsTo: ceo.id,
      goals: ['Lead marketing and user acquisition'],
      template: 'cLevel'
    },
    {
      name: 'CLO - Regulatory & Compliance',
      role: 'general',
      reportsTo: ceo.id,
      goals: ['Ensure regulatory compliance and legal requirements'],
      template: 'cLevel'
    }
  ];

  for (const agent of structure) {
    if (!byName[agent.name]) {
      await createAgent(
        agent.name,
        agent.role,
        agent.reportsTo,
        agent.goals,
        agent.template
      );
    } else {
      console.log(`ℹ️  ${agent.name} already exists`);
    }
  }

  console.log('\n✨ Setup complete!\n');
  await printStatusReport();
}

/**
 * Print status report
 */
async function printStatusReport() {
  const summary = await getStatusSummary();

  console.log('═'.repeat(60));
  console.log('  RAFO-B AI AGENT STATUS REPORT');
  console.log('═'.repeat(60));
  console.log(`\n  Total Agents: ${summary.total}`);
  console.log(`  Status: ${JSON.stringify(summary.statuses)}`);
  console.log(`\n  Roles:`);
  Object.entries(summary.roles).forEach(([role, count]) => {
    console.log(`    ${role}: ${count}`);
  });
  console.log('\n' + '═'.repeat(60) + '\n');

  // Show top-level agents
  const cLevel = summary.agents.filter(a => a.role === 'ceo' || a.role === 'cto' || a.role === 'cfo' || a.role === 'cmo' || a.role === 'pm' && a.name.includes('COO'));
  console.log('  C-LEVEL TEAM:');
  cLevel.forEach(a => {
    const icon = a.status === 'idle' ? '🟢' : a.status === 'error' ? '🔴' : '🔵';
    console.log(`    ${icon} ${a.name} [${a.status}]`);
  });
  console.log();
}

// CLI interface
const command = process.argv[2];

(async () => {
  switch (command) {
    case 'setup':
      await setupRafoBAGents();
      break;
    case 'status':
      await printStatusReport();
      break;
    case 'create':
      if (process.argv.length < 6) {
        console.log('Usage: node src/paperclip-agents.js create <name> <role> <reportsToId> [goals]');
        process.exit(1);
      }
      await createAgent(
        process.argv[3],
        process.argv[4],
        process.argv[5],
        [process.argv[6] || '']
      );
      break;
    case 'wake':
      if (!process.argv[3]) {
        console.log('Usage: node src/paperclip-agents.js wake <agentId>');
        process.exit(1);
      }
      await wakeAgent(process.argv[3]);
      break;
    default:
      console.log(`
Paperclip Agent Manager for Rafo-B

Usage: node src/paperclip-agents.js <command> [args]

Commands:
  setup           Initialize all Rafo-B agents
  status          Print agent status report
  create          Create a new agent
  wake            Wake/restart an agent

Examples:
  node src/paperclip-agents.js setup
  node src/paperclip-agents.js status
  node src/paperclip-agents.js create "My Agent" general <parentId> "My goal"
  node src/paperclip-agents.js wake <agentId>
      `);
  }
})();

module.exports = {
  getAllAgents,
  createAgent,
  updateAgent,
  wakeAgent,
  getStatusSummary,
  setupRafoBAGents
};
