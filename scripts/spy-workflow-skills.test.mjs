import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const names = [
  'athenous-competitor-research',
  'athenous-ad-intelligence',
  'athenous-creative-analysis',
  'athenous-social-media-spy',
  'athenous-landing-page-analyst',
  'athenous-competitor-monitoring',
  'athenous-campaign-strategist',
  'athenous-agency-intelligence-report',
  'athenous-market-research',
  'athenous-campaign-opportunity',
];
const forbidden = /\b(optimize_campaign|update_post|crawl_site|get_rankings)\b|without explicit approval|ad library api is connected/i;

test('Spy workflow skills stay standalone and do not invent live data', () => {
  const plugin = JSON.parse(readFileSync(`${root}.claude-plugin/plugin.json`, 'utf8'));
  const license = readFileSync(`${root}LICENSE`, 'utf8');
  for (const name of names) {
    const text = readFileSync(`${root}skills/${name}/SKILL.md`, 'utf8');
    assert.match(text, new RegExp(`^name: ${name}$`, 'm'));
    assert.match(text, /No Athenous account is required/);
    assert.match(text, /CC BY 4\.0/);
    assert.match(text, /not a separate ZIP/);
    assert.match(text, /unavailable/);
    assert.doesNotMatch(text, forbidden);
    assert.ok(plugin.skills.includes(`./skills/${name}`), name);
    assert.ok(license.includes(`skills/${name}/SKILL.md`), name);
  }
  assert.equal(names.length, 10);
});
