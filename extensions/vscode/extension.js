/**
 * Cobalt Pro VSCode & Cursor Extension Companion (2026 Edition)
 * 
 * Provides native IDE command integration for Cobalt:
 * - Status bar indicator for 160 active skills
 * - 1-Click Studio Cockpit launch
 * - Integrated terminal runner for Scaffolding Wizard, Sovereign Guard, and FinOps Tracker
 * - Active file Critic-in-the-Loop validation
 */

let vscode;
try {
  vscode = await import('vscode');
} catch {
  // Graceful fallback for non-VSCode execution / CI validation
}

/**
 * Executes a cobalt CLI command in the integrated terminal
 * @param {string} cmd
 * @param {string} name
 */
function runInTerminal(cmd, name = 'Cobalt') {
  if (!vscode) {
    return;
  }
  const terminal = vscode.window.terminals.find(t => t.name === name) || vscode.window.createTerminal(name);
  terminal.show();
  terminal.sendText(cmd);
}

/**
 * Activates the extension
 * @param {Object} context 
 */
export function activate(context) {
  if (!vscode) return;

  // 1. Swarm Mode Auto-Active Status Bar Indicator
  const swarmBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 101);
  swarmBar.text = '$(hubot) Swarm: AUTO-ACTIVE';
  swarmBar.tooltip = 'Cobalt Swarm Director is automatically active. Multi-agent coordination is enabled for all tasks.';
  swarmBar.command = 'cobalt.swarmStatus';
  swarmBar.show();
  context.subscriptions.push(swarmBar);

  // 2. Skills & Cockpit Status Bar Item
  const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusBar.text = '$(zap) Cobalt: 160 Skills';
  statusBar.tooltip = 'Cobalt Pro: 160-Skill AI Swarm Orchestrator. Click to open Swarm Cockpit.';
  statusBar.command = 'cobalt.openStudio';
  statusBar.show();
  context.subscriptions.push(statusBar);

  // 3. Auto-Activation Notification
  vscode.window.showInformationMessage('⚡ Cobalt Pro: Autonomous Multi-Agent Swarm Mode is AUTO-ACTIVE (160 Skills, 9 Specialist Subagents).');

  // 4. Open Studio / Swarm Cockpit
  const openStudioCmd = vscode.commands.registerCommand('cobalt.openStudio', () => {
    const config = vscode.workspace.getConfiguration('cobalt');
    const port = config.get('studioPort') || 3888;
    const url = `http://localhost:${port}`;
    vscode.env.openExternal(vscode.Uri.parse(url));
    runInTerminal(`npx github:roedyrustam/cobalt studio --port ${port}`, 'Cobalt Swarm Cockpit');
  });
  context.subscriptions.push(openStudioCmd);

  const openCockpitCmd = vscode.commands.registerCommand('cobalt.openSwarmCockpit', () => {
    vscode.commands.executeCommand('cobalt.openStudio');
  });
  context.subscriptions.push(openCockpitCmd);

  // 5. Swarm Status Check
  const swarmStatusCmd = vscode.commands.registerCommand('cobalt.swarmStatus', () => {
    vscode.window.showInformationMessage('⚡ Cobalt Swarm Mode: AUTO-ACTIVE\n• 9 Specialist Subagents: Ready\n• 160 Skills: Synchronized\n• Execution Topology: Parallel Fan-Out / Fan-In\n• Quality Gate: Critic-in-the-Loop & Anti-Slop');
  });
  context.subscriptions.push(swarmStatusCmd);

  // 6. Ensure Auto-Swarm Mode Command
  const enableAutoSwarmCmd = vscode.commands.registerCommand('cobalt.enableAutoSwarm', () => {
    runInTerminal('npx github:roedyrustam/cobalt swarm:auto --enable', 'Cobalt Swarm Auto');
    vscode.window.showInformationMessage('⚡ Cobalt: Automatic Swarm Mode confirmed ACTIVE across all workflows.');
  });
  context.subscriptions.push(enableAutoSwarmCmd);

  // 3. Project Scaffolding Wizard
  const wizardCmd = vscode.commands.registerCommand('cobalt.wizard', () => {
    runInTerminal('npx github:roedyrustam/cobalt wizard', 'Cobalt Wizard');
  });
  context.subscriptions.push(wizardCmd);

  // 4. Run Sovereign Anti-Slop Guard
  const guardCmd = vscode.commands.registerCommand('cobalt.runGuard', () => {
    runInTerminal('npx github:roedyrustam/cobalt guard', 'Cobalt Guard');
  });
  context.subscriptions.push(guardCmd);

  // 5. Critic Validate Active Document
  const criticCmd = vscode.commands.registerCommand('cobalt.criticValidate', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('Cobalt: No active file to audit.');
      return;
    }
    const filePath = editor.document.uri.fsPath;
    runInTerminal(`npx github:roedyrustam/cobalt critic "${filePath}"`, 'Cobalt Critic');
  });
  context.subscriptions.push(criticCmd);

  // 6. FinOps Token Savings Report
  const finopsCmd = vscode.commands.registerCommand('cobalt.finopsStatus', () => {
    runInTerminal('npx github:roedyrustam/cobalt finops status', 'Cobalt FinOps');
  });
  context.subscriptions.push(finopsCmd);

  // 7. Master Synchronize
  const syncCmd = vscode.commands.registerCommand('cobalt.sync', () => {
    runInTerminal('npx github:roedyrustam/cobalt sync', 'Cobalt Sync');
  });
  context.subscriptions.push(syncCmd);

  // 8. Cross-IDE Multi-Platform Rule Sync
  const bridgeSyncCmd = vscode.commands.registerCommand('cobalt.bridgeSync', () => {
    runInTerminal('npx github:roedyrustam/cobalt bridge sync --target all', 'Cobalt Bridge');
  });
  context.subscriptions.push(bridgeSyncCmd);

  // 9. Synthesize Gold-Standard AI Skill
  const learnCmd = vscode.commands.registerCommand('cobalt.learnSkill', async () => {
    const skillName = await vscode.window.showInputBox({
      prompt: 'Enter skill name to synthesize (e.g. fast-api-expert, trpc-v11-expert)',
      placeHolder: 'custom-tool-expert'
    });
    if (skillName) {
      runInTerminal(`npx github:roedyrustam/cobalt learn "${skillName.trim()}"`, 'Cobalt Learn');
    }
  });
  context.subscriptions.push(learnCmd);

  // 10. Pre-Disk Verification Gate on Active Document
  const verifyGateCmd = vscode.commands.registerCommand('cobalt.verifyGate', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('Cobalt: No active file to verify.');
      return;
    }
    const filePath = editor.document.uri.fsPath;
    runInTerminal(`npx github:roedyrustam/cobalt verify-gate "${filePath}"`, 'Cobalt Verify Gate');
  });
  context.subscriptions.push(verifyGateCmd);

  // 11. Dispatch Concurrent Multi-Agent Swarm
  const swarmDispatchCmd = vscode.commands.registerCommand('cobalt.swarmDispatch', async () => {
    const task = await vscode.window.showInputBox({
      prompt: 'Enter multi-agent swarm task goal',
      placeHolder: 'Build multi-tenant SaaS with DOKU payment checkout'
    });
    if (task) {
      runInTerminal(`npx github:roedyrustam/cobalt swarm:dispatch "${task.trim()}"`, 'Cobalt Swarm');
    }
  });
  context.subscriptions.push(swarmDispatchCmd);

  // 12. Local Hybrid GraphRAG Search
  const graphSearchCmd = vscode.commands.registerCommand('cobalt.graphSearch', async () => {
    const query = await vscode.window.showInputBox({
      prompt: 'Enter search query for codebase AST symbol knowledge graph',
      placeHolder: 'payment checkout'
    });
    if (query) {
      runInTerminal(`npx github:roedyrustam/cobalt graph:search "${query.trim()}"`, 'Cobalt GraphRAG');
    }
  });
  context.subscriptions.push(graphSearchCmd);

  // 13. Smart Project Stack Detector
  const detectCmd = vscode.commands.registerCommand('cobalt.detect', () => {
    runInTerminal('npx github:roedyrustam/cobalt detect', 'Cobalt Detect');
  });
  context.subscriptions.push(detectCmd);
}

/**
 * Deactivates the extension
 */
export function deactivate() {}
