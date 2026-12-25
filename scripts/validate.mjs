import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const errors = [];

const STANDALONE = [
  'athenous-marketing-strategist',
  'athenous-seo-strategist',
  'athenous-social-media-manager',
  'athenous-ads-strategist',
  'athenous-agency-growth',
  'athenous-spy',
];

const CONNECTED = [
  'athenous-weekly-plan',
  'athenous-launch-kit',
  'athenous-performance-recap',
  'athenous-campaign-check',
  'athenous-spy-workspace',
];

const SPY_WORKFLOWS = [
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

const ALLOWED_TOOLS = new Set([
  'whoami', 'list_workspaces', 'list_connectors', 'list_ad_accounts', 'mcp_setup_hint',
  'list_posts', 'get_post', 'schedule_post', 'sync_post_analytics', 'post_analytics_summary',
  'automation_analytics_summary', 'update_post_draft', 'list_campaigns', 'get_campaign',
  'get_campaign_publications', 'list_campaign_bulk_jobs', 'get_campaign_bulk_job',
  'validate_campaign_plan', 'sync_campaign_analytics', 'get_campaign_platform_recommendations',
  'get_brand_voice', 'save_brand_voice', 'generate_captions', 'generate_seo_metadata',
  'generate_content_calendar', 'generate_marketing_copy', 'prepare_social_strategy',
  'list_inbox', 'get_inbox_item', 'inbox_stats', 'update_inbox_item', 'save_inbox_note',
  'spy_list_analyses', 'spy_get_analysis', 'spy_analyze_url', 'spy_analyze_landing_page',
  'spy_save_analysis', 'spy_list_watchlists', 'spy_get_watchlist_activity', 'spy_create_watchlist',
  'spy_list_competitors', 'spy_get_competitor', 'spy_analyze_ad', 'spy_analyze_creative',
  'spy_analyze_social_post', 'spy_compare_competitors', 'spy_list_adapters', 'spy_compare_analyses',
  'spy_list_reports', 'spy_create_report', 'spy_list_campaign_briefs', 'spy_generate_campaign_brief',
]);

const FORBIDDEN_TOOLS = [
  'publish_post', 'delete_post', 'publish_campaigns', 'set_campaign_status',
  'delete_campaigns', 'optimize_campaign', 'update_post', 'crawl_site', 'get_rankings',
];

function fail(message) {
  errors.push(message);
}

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function parseFrontmatter(text, rel) {
  if (!text.startsWith('---\n')) {
    fail(`${rel}: missing YAML frontmatter`);
    return {};
  }
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) {
    fail(`${rel}: unclosed YAML frontmatter`);
    return {};
  }
  const fm = text.slice(4, end);
  const data = {};
  for (const line of fm.split('\n')) {
    const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (match) data[match[1]] = match[2].replace(/^"|"$/g, '');
    const nested = line.match(/^  ([A-Za-z0-9_]+):\s*(.*)$/);
    if (nested) data[`metadata.${nested[1]}`] = nested[2].replace(/^"|"$/g, '');
  }
  data.body = text.slice(end + 5);
  data.raw = fm;
  return data;
}

function walkSkillFiles(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'dist' || name === 'node_modules') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkSkillFiles(path, acc);
    else if (name === 'SKILL.md') acc.push(path);
  }
  return acc;
}

const skillFiles = walkSkillFiles(root);
const licensed = [];
const names = new Map();

for (const abs of skillFiles) {
  const rel = relative(root, abs);
  const text = readFileSync(abs, 'utf8');
  const fm = parseFrontmatter(text, rel);
  if (!fm.name) fail(`${rel}: missing name`);
  if (!fm.description) fail(`${rel}: missing description`);
  if (fm.description && fm.description.length > 1024) fail(`${rel}: description exceeds 1024 characters`);
  if (fm.name && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fm.name)) fail(`${rel}: invalid name ${fm.name}`);
  if (fm.name && /(claude|anthropic)/.test(fm.name)) fail(`${rel}: name cannot contain claude or anthropic`);

  const dirName = rel.split('/').slice(-2, -1)[0];
  if (fm.name && dirName !== fm.name) fail(`${rel}: directory ${dirName} does not match name ${fm.name}`);

  if (rel !== '.agents/skills/athenous-spy/SKILL.md') licensed.push(rel);

  if (fm.name) {
    const existing = names.get(fm.name) || [];
    existing.push(rel);
    names.set(fm.name, existing);
  }

  for (const tool of FORBIDDEN_TOOLS) {
    const pattern = new RegExp(`\\b${tool}\\b`);
    if (pattern.test(text)) fail(`${rel}: mentions unavailable hosted tool ${tool}`);
  }

  const mentioned = [...text.matchAll(/`([a-z][a-z0-9_]+)`/g)].map((match) => match[1]);
  for (const token of mentioned) {
    if (token.includes('_') && !ALLOWED_TOOLS.has(token) && !['last_synced_at', 'metrics_error', 'generationStatus', 'requestedSlots', 'generatedCaptions', 'failedCaptions', 'remainingSlots', 'brandVoiceSource', 'brandVoicePersisted', 'savedBrandVoice', 'brand_voice_applied', 'confirmationToken', 'idempotencyKey', 'workspaceId', 'connectorId', 'campaignId', 'postId'].includes(token)) {
      fail(`${rel}: unknown tool or field \`${token}\``);
    }
  }

  if (/\b(has been published|I published|campaign launched|budget updated)\b/i.test(text) && !/does not publish|do not publish|Never say/i.test(text)) {
    fail(`${rel}: possible publishing claim`);
  }
}

for (const [name, paths] of names) {
  const unique = paths.filter((path) => path !== '.agents/skills/athenous-spy/SKILL.md');
  if (name === 'athenous-spy') {
    const allowed = new Set(['athenous-spy/SKILL.md', '.agents/skills/athenous-spy/SKILL.md']);
    for (const path of paths) {
      if (!allowed.has(path)) fail(`duplicate skill name athenous-spy at ${path}`);
    }
    continue;
  }
  if (unique.length > 1) fail(`duplicate skill name ${name}: ${unique.join(', ')}`);
}

if (read('athenous-spy/SKILL.md') !== read('.agents/skills/athenous-spy/SKILL.md')) {
  fail('.agents/skills/athenous-spy/SKILL.md must match athenous-spy/SKILL.md');
}
if (read('athenous-spy/agents/openai.yaml') !== read('.agents/skills/athenous-spy/agents/openai.yaml')) {
  fail('Spy openai.yaml copies must match');
}

const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'));
if (plugin.version !== '1.2.0') fail(`plugin version is ${plugin.version}, expected 1.2.0`);
if (marketplace.plugins?.[0]?.name !== 'athenous') fail('marketplace plugin name must be athenous');

const expectedPluginSkills = [
  ...STANDALONE.map((name) => `./${name}`),
  ...CONNECTED.map((name) => `./skills/${name}`),
  ...SPY_WORKFLOWS.map((name) => `./skills/${name}`),
];

if (plugin.skills.includes('./skills/athenous-core')) {
  fail('athenous-core must not be a discoverable plugin skill');
}

for (const path of expectedPluginSkills) {
  if (!plugin.skills.includes(path)) fail(`plugin.json missing ${path}`);
  const skillFile = join(root, path, 'SKILL.md');
  if (!existsSync(skillFile)) fail(`plugin path missing SKILL.md: ${path}`);
}
for (const path of plugin.skills) {
  if (!expectedPluginSkills.includes(path)) fail(`plugin.json has unexpected skill ${path}`);
}

for (const name of CONNECTED.concat(SPY_WORKFLOWS, ['athenous-core'])) {
  const text = read(`skills/${name}/SKILL.md`);
  if (name !== 'athenous-core' && !text.includes('../athenous-core/SKILL.md')) {
    fail(`skills/${name}/SKILL.md must reference athenous-core`);
  }
}

const license = read('LICENSE');
if (licensed.length !== 22) fail(`expected 22 licensed SKILL.md files, found ${licensed.length}`);
for (const rel of licensed) {
  if (!license.includes(rel)) fail(`LICENSE missing ${rel}`);
}
if (license.includes('skills/athenous-spy/SKILL.md')) fail('LICENSE still lists skills/athenous-spy/SKILL.md');

const readme = read('README.md');
if (!readme.includes('twenty-two `SKILL.md` files')) fail('README skill count must say twenty-two');
if (!readme.includes('athenous-spy-workspace')) fail('README must document athenous-spy-workspace');
if (!readme.includes('https://mcp.athenous.io/mcp')) fail('README must link the hosted MCP URL');
if (!readme.includes('https://athenous.io')) fail('README must link athenous.io');
if (!readme.includes('https://app.athenous.io')) fail('README must link app.athenous.io');
if (readme.includes('skills/athenous-spy/SKILL.md') && readme.includes('| `athenous-spy` |')) {
  fail('README still presents connected Spy as athenous-spy');
}

const published = [
  'https://athenous.io/claude-skills/downloads/v1.0.1/athenous-marketing-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.2/athenous-marketing-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.1/athenous-seo-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.2/athenous-seo-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.1/athenous-social-media-manager.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.2/athenous-social-media-manager.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.1/athenous-ads-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.2/athenous-ads-strategist.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.1/athenous-agency-growth.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.2/athenous-agency-growth.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.3/athenous-spy.zip',
  'https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy.zip',
];
for (const url of published) {
  if (!readme.includes(url)) fail(`README missing published download ${url}`);
}

for (const name of STANDALONE) {
  const fm = parseFrontmatter(read(`${name}/SKILL.md`), `${name}/SKILL.md`);
  if (!fm['metadata.version']) fail(`${name}: missing metadata.version`);
}

const spyVersion = parseFrontmatter(read('athenous-spy/SKILL.md'), 'athenous-spy/SKILL.md')['metadata.version'];
const spyPlugin = JSON.parse(read('chatgpt/athenous-spy/plugin.json'));
const spyCodex = JSON.parse(read('chatgpt/athenous-spy/.codex-plugin/plugin.json'));
if (spyPlugin.version !== spyVersion || spyCodex.version !== spyVersion) {
  fail(`Spy ChatGPT plugin versions must match SKILL.md version ${spyVersion}`);
}

const core = read('skills/athenous-core/SKILL.md');
if (!core.includes('confirmation')) fail('athenous-core must require confirmation for writes');
if (!core.includes('list_posts')) fail('athenous-core must check list_posts before retrying a write');

const changelog = read('CHANGELOG.md');
if (!changelog.includes('Plugin 1.2.0')) fail('CHANGELOG.md must document Plugin 1.2.0');

const packaged = spawnSync(process.execPath, [join(root, 'scripts/package.mjs')], { encoding: 'utf8' });
if (packaged.status !== 0) fail(`package.mjs failed: ${packaged.stderr || packaged.stdout}`);

for (const name of STANDALONE) {
  const zipPath = join(root, 'dist', `${name}.zip`);
  if (!existsSync(zipPath)) {
    fail(`missing dist/${name}.zip`);
    continue;
  }
  const listing = spawnSync('python3', ['-c', 'import sys, zipfile; print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))', zipPath], { encoding: 'utf8' });
  const namesInZip = listing.stdout.trim().split('\n');
  if (namesInZip.join() !== `${name}/SKILL.md`) fail(`dist/${name}.zip has unexpected contents: ${namesInZip.join(', ')}`);
  const extracted = spawnSync('python3', ['-c', 'import sys, zipfile; sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))', zipPath, `${name}/SKILL.md`]);
  if (!extracted.stdout.equals(readFileSync(join(root, name, 'SKILL.md')))) {
    fail(`dist/${name}.zip SKILL.md does not match source`);
  }
}

const gemini = spawnSync('python3', ['-c', 'import sys, zipfile; print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))', join(root, 'dist/athenous-spy-gemini.zip')], { encoding: 'utf8' });
if (gemini.stdout.trim() !== 'SKILL.md') fail('Gemini ZIP must contain SKILL.md at the root');

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validation passed: ${licensed.length} licensed skills, ${plugin.skills.length} plugin skills, ${STANDALONE.length} standalone packages.`);
