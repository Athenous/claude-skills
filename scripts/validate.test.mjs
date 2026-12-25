import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('repository validation passes', () => {
  const result = spawnSync(process.execPath, [`${root}scripts/validate.mjs`], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Validation passed/);
});

test('plugin exposes connected workflows and hides athenous-core', () => {
  const plugin = JSON.parse(readFileSync(`${root}.claude-plugin/plugin.json`, 'utf8'));
  for (const name of [
    'athenous-weekly-plan',
    'athenous-launch-kit',
    'athenous-performance-recap',
    'athenous-campaign-check',
    'athenous-spy-workspace',
  ]) {
    assert.ok(plugin.skills.includes(`./skills/${name}`), name);
  }
  assert.equal(plugin.skills.includes('./skills/athenous-core'), false);
  assert.equal(plugin.skills.includes('./skills/athenous-spy'), false);
});

test('standalone Spy keeps the published skill name', () => {
  const standalone = readFileSync(`${root}athenous-spy/SKILL.md`, 'utf8');
  const workspace = readFileSync(`${root}skills/athenous-spy-workspace/SKILL.md`, 'utf8');
  assert.match(standalone, /^name: athenous-spy$/m);
  assert.match(workspace, /^name: athenous-spy-workspace$/m);
});
