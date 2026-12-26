import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { readFileSync } from 'node:fs';

const { version: VERSION } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const execFileAsync = promisify(execFile);
const CLI_PATH = path.resolve(process.cwd(), 'cli/cobalt.mjs');
const DOCTOR_PATH = path.resolve(process.cwd(), 'scripts/doctor.mjs');

test('Cobalt CLI & Doctor Contract Suite', async (t) => {
  await t.test('prints help menu with core commands', async () => {
    const { stdout } = await execFileAsync(process.execPath, [CLI_PATH, 'help'], { timeout: 10000 });
    assert.match(stdout, /studio/i);
    assert.match(stdout, /detect/i);
    assert.match(stdout, /mcp/i);
  });

  await t.test('reports the package.json version', async () => {
    const { stdout } = await execFileAsync(process.execPath, [CLI_PATH, 'version', 'current'], { timeout: 10000 });
    assert.ok(stdout.includes(VERSION));
  });

  await t.test('runs detect --help cleanly', async () => {
    const { stdout } = await execFileAsync(process.execPath, [CLI_PATH, 'detect', '--help'], { timeout: 10000 });
    assert.match(stdout, /detect/i);
  });

  await t.test('exits cleanly with valid JSON from doctor --json', async () => {
    const { stdout } = await execFileAsync(process.execPath, [DOCTOR_PATH, '--json'], { timeout: 60000 });
    const report = JSON.parse(stdout);
    assert.equal(report.version, VERSION);
    assert.equal(report.totalSkills, 160);
    assert.equal(report.totalSubagents, 9);
    assert.equal(report.passed, true);
    assert.equal(report.passedCount, 8);
    assert.equal(report.failedCount, 0);
    assert.ok(report.checks.some((check) => check.id === 'brand' && check.passed));
    assert.ok(report.checks.some((check) => check.id === 'skills-safety' && check.passed));
    for (const check of report.checks) {
      assert.equal(check.passed, true, `Doctor check failed: ${check.id}`);
      assert.doesNotMatch(check.summary, /\x1b\[/);
    }
  });
});
