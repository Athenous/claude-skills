import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { inventory, zipNames } from './lib.mjs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('package build writes Cursor, ChatGPT, and Gemini archives plus a release manifest', () => {
  const result = spawnSync(process.execPath, [`${root}scripts/package.mjs`], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const { standalone } = inventory();
  const manifest = JSON.parse(readFileSync(`${root}dist/release-manifest.json`, 'utf8'));
  assert.equal(manifest.packages.length, standalone.length * 4);
  for (const skill of standalone) {
    assert.deepEqual(zipNames(`${root}dist/${skill.name}.zip`), [`${skill.name}/SKILL.md`]);
    assert.deepEqual(zipNames(`${root}dist/${skill.name}-gemini.zip`), ['SKILL.md']);
    assert.ok(existsSync(`${root}dist/${skill.name}-chatgpt.zip`));
    assert.ok(existsSync(`${root}dist/${skill.name}-chatgpt-skill.zip`));
  }
  for (const entry of manifest.packages) {
    assert.match(entry.sha256, /^[a-f0-9]{64}$/);
    assert.equal(entry.compatibilityVerification, 'not_tested');
    assert.ok(['published', 'unpublished'].includes(entry.publicationStatus));
  }
});
