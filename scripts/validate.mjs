import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  DISCOVERY_COPY,
  SHARED_SKILL,
  distributionMatrix,
  hasChatgptPackaging,
  inventory,
  mcpInventory,
  mentionedTools,
  parseFrontmatter,
  pluginManifest,
  publishedDownloads,
  read,
  readJson,
  referencedSkillFiles,
  root,
  zipNames,
  zipRead,
} from './lib.mjs';

const errors = [];
const fail = (message) => errors.push(message);

const ALLOWED_PLUGIN_FIELDS = new Set([
  'name', 'displayName', 'version', 'description', 'author', 'homepage',
  'documentationUrl', 'supportUrl', 'privacyPolicyUrl', 'termsOfServiceUrl', 'repository', 'license', 'icon', 'network',
  'keywords', 'skills',
]);
const ALLOWED_CHATGPT_PLUGIN_FIELDS = new Set([
  '$schema', 'name', 'version', 'description', 'author', 'homepage',
  'repository', 'license', 'keywords', 'extensions',
]);
const ALLOWED_CODEX_FIELDS = new Set([
  'name', 'version', 'description', 'skills', 'interface',
]);
const FIELD_TOKENS = new Set([
  'last_synced_at', 'metrics_error', 'generationStatus', 'requestedSlots',
  'generatedCaptions', 'failedCaptions', 'remainingSlots', 'brandVoiceSource',
  'brandVoicePersisted', 'savedBrandVoice', 'brand_voice_applied',
  'confirmationToken', 'idempotencyKey', 'workspaceId', 'connectorId',
  'campaignId', 'postId',
]);

const mcp = mcpInventory();
const allowedTools = new Set(mcp.tools.map((tool) => tool.name));
const writeTools = new Set(mcp.tools.filter((tool) => tool.access === 'write').map((tool) => tool.name));
const confirmTools = new Set(mcp.tools.filter((tool) => tool.confirmation).map((tool) => tool.name));
const { licensed, standalone, connected, shared } = inventory();
const plugin = pluginManifest();
const marketplace = readJson('.claude-plugin/marketplace.json');
const published = publishedDownloads();
const distribution = distributionMatrix();

if (mcp.tools.length !== allowedTools.size) fail('hosted MCP docs have duplicate tool names');
if (mcp.source !== 'https://developers.athenous.io/mcp') {
  fail('hosted MCP inventory must cite https://developers.athenous.io/mcp');
}
if (existsSync(join(root, 'docs/hosted-mcp-tools.json'))) {
  fail('docs/hosted-mcp-tools.json must not be committed');
}

for (const skill of licensed) {
  const { rel, fm, text, dirName } = skill;
  if (!fm.name) fail(`${rel}: missing name`);
  if (!fm.description) fail(`${rel}: missing description`);
  if (!fm.compatibility) fail(`${rel}: missing compatibility`);
  if (!fm['metadata.author']) fail(`${rel}: missing metadata.author`);
  if (!fm['metadata.version']) fail(`${rel}: missing metadata.version`);
  if (fm.description && fm.description.length > 1024) fail(`${rel}: description exceeds 1024 characters`);
  if (fm.name && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fm.name)) fail(`${rel}: invalid name ${fm.name}`);
  if (fm.name && /(claude|anthropic)/.test(fm.name)) fail(`${rel}: name cannot contain claude or anthropic`);
  if (fm.name && dirName !== fm.name) fail(`${rel}: directory ${dirName} does not match name ${fm.name}`);

  for (const tool of mcp.forbiddenHosted) {
    const pattern = new RegExp(`\\b${tool}\\b`);
    if (pattern.test(text)) fail(`${rel}: mentions unavailable hosted tool ${tool}`);
  }

  const mentioned = [...text.matchAll(/`([a-z][a-z0-9_]+)`/g)].map((match) => match[1]);
  for (const token of mentioned) {
    if (token.includes('_') && !allowedTools.has(token) && !FIELD_TOKENS.has(token)) {
      fail(`${rel}: unknown tool or field \`${token}\``);
    }
  }

  if (/\b(has been published|I published|campaign launched|budget updated)\b/i.test(text) && !/does not publish|do not publish|Never say/i.test(text)) {
    fail(`${rel}: possible publishing claim`);
  }
  if (/\b(api[_-]?key|ATHENOUS_API_KEY|Bearer [A-Za-z0-9]|sk-[A-Za-z0-9]{8,})\b/.test(text) && !/no API key|API key|does not use an API key/i.test(text)) {
    fail(`${rel}: possible credential or API key`);
  }

  const tools = mentionedTools(text, allowedTools);
  const writes = tools.filter((name) => writeTools.has(name));
  const confirms = tools.filter((name) => confirmTools.has(name));
  const followsCore = text.includes('../athenous-core/SKILL.md');
  if (confirms.length && !followsCore && !/confirm/i.test(text)) {
    fail(`${rel}: mentions confirmation tools without a confirmation rule`);
  }
  if (writes.length && skill.kind === 'standalone' && !/confirm/i.test(text) && !/does not call Athenous/i.test(text)) {
    fail(`${rel}: standalone skill mentions write tools without confirmation guidance`);
  }

  for (const ref of referencedSkillFiles(text)) {
    const cleaned = ref.replace(/^\.\.\//, 'skills/').replace(/^\.\//, '');
    const candidates = [
      join(root, cleaned),
      join(root, 'skills', ref.replace(/^\.\.\//, '')),
      join(root, ref),
    ];
    if (!candidates.some((path) => existsSync(path))) {
      fail(`${rel}: referenced file missing: ${ref}`);
    }
  }
}

const names = new Map();
for (const skill of licensed) {
  const existing = names.get(skill.name) || [];
  existing.push(skill.rel);
  names.set(skill.name, existing);
}
const discovery = parseFrontmatter(read(DISCOVERY_COPY), DISCOVERY_COPY, fail);
if (discovery.name) {
  const existing = names.get(discovery.name) || [];
  existing.push(DISCOVERY_COPY);
  names.set(discovery.name, existing);
}
for (const [name, paths] of names) {
  if (name === 'athenous-spy') {
    const allowed = new Set(['athenous-spy/SKILL.md', DISCOVERY_COPY]);
    for (const path of paths) {
      if (!allowed.has(path)) fail(`duplicate skill name athenous-spy at ${path}`);
    }
    continue;
  }
  const unique = paths.filter((path) => path !== DISCOVERY_COPY);
  if (unique.length > 1) fail(`duplicate skill name ${name}: ${unique.join(', ')}`);
}

if (read('athenous-spy/SKILL.md') !== read(DISCOVERY_COPY)) {
  fail(`${DISCOVERY_COPY} must match athenous-spy/SKILL.md`);
}
if (read('athenous-spy/agents/openai.yaml') !== read('.agents/skills/athenous-spy/agents/openai.yaml')) {
  fail('Spy openai.yaml copies must match');
}

for (const field of Object.keys(plugin)) {
  if (!ALLOWED_PLUGIN_FIELDS.has(field)) fail(`plugin.json has unsupported field ${field}`);
}
if (!plugin.name || !plugin.version || !plugin.description || !Array.isArray(plugin.skills)) {
  fail('plugin.json is missing name, version, description, or skills');
}
if (marketplace.plugins?.[0]?.name !== plugin.name) fail('marketplace plugin name must match plugin.json');
if (plugin.skills.includes(`./skills/${SHARED_SKILL}`)) {
  fail('athenous-core must not be a discoverable plugin skill');
}

const expectedPluginSkills = [
  ...standalone.map((skill) => `./${skill.name}`),
  ...connected.map((skill) => `./skills/${skill.name}`),
];
for (const path of expectedPluginSkills) {
  if (!plugin.skills.includes(path)) fail(`plugin.json missing ${path}`);
  if (!existsSync(join(root, path, 'SKILL.md'))) fail(`plugin path missing SKILL.md: ${path}`);
}
for (const path of plugin.skills) {
  if (!expectedPluginSkills.includes(path)) fail(`plugin.json has unexpected skill ${path}`);
}

for (const skill of connected) {
  if (!skill.text.includes('../athenous-core/SKILL.md')) {
    fail(`${skill.rel} must reference athenous-core`);
  }
  if (skill.version !== plugin.version) {
    fail(`${skill.rel}: version ${skill.version} must match plugin version ${plugin.version}`);
  }
}
if (shared[0] && shared[0].version !== plugin.version) {
  fail(`athenous-core version ${shared[0].version} must match plugin version ${plugin.version}`);
}

const license = read('LICENSE');
for (const skill of licensed) {
  if (!license.includes(skill.rel)) fail(`LICENSE missing ${skill.rel}`);
}
if (license.includes('skills/athenous-spy/SKILL.md')) fail('LICENSE still lists skills/athenous-spy/SKILL.md');

const readme = read('README.md');
const install = read('docs/install.md');
if (!readme.includes('athenous-spy-workspace')) fail('README must document athenous-spy-workspace');
// The directory shows the README as the listing, and its security scan rejects behaviour that is not disclosed there.
if (!/Meta campaign[^.]*ad spend/.test(readme)) fail('README must say that a connector tool can publish a Meta campaign and start ad spend');
for (const skill of plugin.skills) {
  if (!readme.includes(`\`${skill.split('/').pop()}\``)) fail(`README must list ${skill}`);
}
if (!readme.includes('https://mcp.athenous.io/mcp')) fail('README must link the hosted MCP URL');
if (!readme.includes('https://athenous.io')) fail('README must link athenous.io');
if (!readme.includes('https://app.athenous.io')) fail('README must link app.athenous.io');
if (!install.includes('Available')) fail('docs/install.md must distinguish Available packaging states');
if (!install.includes('Packaged')) fail('docs/install.md must distinguish Packaged state');
if (!install.includes('Documented')) fail('docs/install.md must distinguish Documented state');
if (!install.includes('Tested')) fail('docs/install.md must distinguish Tested state');
if (!install.includes('Published')) fail('docs/install.md must distinguish Published state');
for (const url of published.immutable) {
  if (!install.includes(url) && !read('docs/release.md').includes(url)) {
    fail(`published download ${url} is missing from docs/install.md and docs/release.md`);
  }
}

for (const skill of standalone) {
  if (!distribution.skills[skill.name]) fail(`docs/distribution.json missing ${skill.name}`);
  if (!hasChatgptPackaging(skill.name)) fail(`missing ChatGPT packaging for ${skill.name}`);

  const pluginJson = readJson(`chatgpt/${skill.name}/plugin.json`);
  const codexJson = readJson(`chatgpt/${skill.name}/.codex-plugin/plugin.json`);
  for (const field of Object.keys(pluginJson)) {
    if (!ALLOWED_CHATGPT_PLUGIN_FIELDS.has(field)) {
      fail(`chatgpt/${skill.name}/plugin.json has unsupported field ${field}`);
    }
  }
  for (const field of Object.keys(codexJson)) {
    if (!ALLOWED_CODEX_FIELDS.has(field)) {
      fail(`chatgpt/${skill.name}/.codex-plugin/plugin.json has unsupported field ${field}`);
    }
  }
  if (pluginJson.name !== skill.name || pluginJson.version !== skill.version) {
    fail(`ChatGPT plugin version for ${skill.name} must match SKILL.md version ${skill.version}`);
  }
  if (codexJson.name !== skill.name || codexJson.version !== skill.version) {
    fail(`ChatGPT Codex plugin version for ${skill.name} must match SKILL.md version ${skill.version}`);
  }
  if (codexJson.skills !== './skills/') fail(`chatgpt/${skill.name} Codex manifest must point at ./skills/`);
  const yaml = read(`${skill.name}/agents/openai.yaml`);
  if (!yaml.includes('display_name:') || !yaml.includes('short_description:') || !yaml.includes('default_prompt:')) {
    fail(`${skill.name}/agents/openai.yaml is missing ChatGPT interface fields`);
  }
}

const core = shared[0]?.text || '';
if (!core.includes('confirmation')) fail('athenous-core must require confirmation for writes');
if (!core.includes('list_posts')) fail('athenous-core must check list_posts before retrying a write');
if (!core.includes('one workspace')) fail('athenous-core must bind the connection to one workspace');

const changelog = read('CHANGELOG.md');
if (!changelog.includes(`Plugin ${plugin.version}`)) fail(`CHANGELOG.md must document Plugin ${plugin.version}`);

const packaged = spawnSync(process.execPath, [join(root, 'scripts/package.mjs')], { encoding: 'utf8' });
if (packaged.status !== 0) fail(`package.mjs failed: ${packaged.stderr || packaged.stdout}`);

const manifestPath = join(root, 'dist/release-manifest.json');
if (!existsSync(manifestPath)) fail('missing dist/release-manifest.json');
const releaseManifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { packages: [] };

for (const skill of standalone) {
  const claudeZip = join(root, 'dist', `${skill.name}.zip`);
  if (!existsSync(claudeZip)) {
    fail(`missing dist/${skill.name}.zip`);
    continue;
  }
  const namesInZip = zipNames(claudeZip);
  if (namesInZip.join() !== `${skill.name}/SKILL.md`) {
    fail(`dist/${skill.name}.zip has unexpected contents: ${namesInZip.join(', ')}`);
  }
  if (!zipRead(claudeZip, `${skill.name}/SKILL.md`).equals(readFileSync(join(root, skill.name, 'SKILL.md')))) {
    fail(`dist/${skill.name}.zip SKILL.md does not match source`);
  }

  const geminiZip = join(root, 'dist', `${skill.name}-gemini.zip`);
  if (!existsSync(geminiZip) || zipNames(geminiZip).join() !== 'SKILL.md') {
    fail(`Gemini ZIP for ${skill.name} must contain SKILL.md at the root`);
  }

  const chatgptSkillZip = join(root, 'dist', `${skill.name}-chatgpt-skill.zip`);
  const skillZipNames = existsSync(chatgptSkillZip) ? zipNames(chatgptSkillZip) : [];
  if (!skillZipNames.includes(`${skill.name}/SKILL.md`) || !skillZipNames.includes(`${skill.name}/agents/openai.yaml`)) {
    fail(`ChatGPT skill ZIP for ${skill.name} has unexpected contents`);
  }

  const chatgptPluginZip = join(root, 'dist', `${skill.name}-chatgpt.zip`);
  const pluginZipNames = existsSync(chatgptPluginZip) ? zipNames(chatgptPluginZip) : [];
  for (const required of ['plugin.json', '.codex-plugin/plugin.json', `skills/${skill.name}/SKILL.md`]) {
    if (!pluginZipNames.includes(required)) fail(`ChatGPT plugin ZIP for ${skill.name} missing ${required}`);
  }
}

const expectedPackages = standalone.length * 4;
if (releaseManifest.packages.length !== expectedPackages) {
  fail(`release manifest has ${releaseManifest.packages.length} packages, expected ${expectedPackages}`);
}
for (const entry of releaseManifest.packages) {
  for (const field of ['skill', 'version', 'platform', 'sourceCommit', 'packageFilename', 'sha256', 'publicationStatus', 'compatibilityVerification']) {
    if (!entry[field]) fail(`release manifest entry missing ${field}`);
  }
  if (!/^[a-f0-9]{64}$/.test(entry.sha256 || '')) fail(`release manifest checksum is not SHA-256 for ${entry.packageFilename}`);
  if (!existsSync(join(root, 'dist', entry.packageFilename))) fail(`release manifest package missing: ${entry.packageFilename}`);
}

const chatgptDirs = existsSync(join(root, 'chatgpt')) ? readdirSync(join(root, 'chatgpt')) : [];
for (const name of chatgptDirs) {
  if (!standalone.some((skill) => skill.name === name)) fail(`unexpected ChatGPT package directory ${name}`);
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validation passed: ${licensed.length} licensed skills, ${plugin.skills.length} plugin skills, ${standalone.length} standalone packages.`);
