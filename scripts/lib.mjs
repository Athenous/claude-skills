import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

export const root = fileURLToPath(new URL('../', import.meta.url));

export const DISCOVERY_COPY = '.agents/skills/athenous-spy/SKILL.md';
export const SHARED_SKILL = 'athenous-core';

export function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

export function readJson(rel) {
  return JSON.parse(read(rel));
}

export function parseFrontmatter(text, rel, fail = () => {}) {
  if (!text.startsWith('---\n')) {
    fail(`${rel}: missing YAML frontmatter`);
    return { body: text, raw: '' };
  }
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) {
    fail(`${rel}: unclosed YAML frontmatter`);
    return { body: text, raw: '' };
  }
  const fm = text.slice(4, end);
  const data = { body: text.slice(end + 5), raw: fm };
  for (const line of fm.split('\n')) {
    const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (match) data[match[1]] = match[2].replace(/^"|"$/g, '');
    const nested = line.match(/^  ([A-Za-z0-9_]+):\s*(.*)$/);
    if (nested) data[`metadata.${nested[1]}`] = nested[2].replace(/^"|"$/g, '');
  }
  return data;
}

export function walkSkillFiles(dir = root, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'dist' || name === 'node_modules') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkSkillFiles(path, acc);
    else if (name === 'SKILL.md') acc.push(path);
  }
  return acc;
}

export function licensedSkillPaths() {
  return walkSkillFiles()
    .map((abs) => relative(root, abs))
    .filter((rel) => rel !== DISCOVERY_COPY)
    .sort();
}

export function skillRecord(rel) {
  const text = read(rel);
  const fm = parseFrontmatter(text, rel);
  const dirName = rel.split('/').slice(-2, -1)[0];
  let kind = 'plugin';
  if (rel === `skills/${SHARED_SKILL}/SKILL.md`) kind = 'shared';
  else if (!rel.startsWith('skills/') && !rel.startsWith('.agents/')) kind = 'standalone';
  else if (rel.startsWith('skills/')) kind = 'connected';
  return {
    rel,
    dirName,
    kind,
    name: fm.name,
    description: fm.description,
    version: fm['metadata.version'],
    compatibility: fm.compatibility,
    text,
    fm,
  };
}

export function inventory() {
  const licensed = licensedSkillPaths().map(skillRecord);
  const standalone = licensed.filter((skill) => skill.kind === 'standalone');
  const connected = licensed.filter((skill) => skill.kind === 'connected');
  const shared = licensed.filter((skill) => skill.kind === 'shared');
  return { licensed, standalone, connected, shared };
}

export function pluginManifest() {
  return readJson('.claude-plugin/plugin.json');
}

const MCP_DOCS = 'https://developers.athenous.io/mcp';

function parseToolRows(html) {
  const rows = [];
  const pattern = /<tr><td><code>([a-z][a-z0-9_]+)<\/code><\/td><td>[\s\S]*?<\/td><td>([\s\S]*?)<\/td><\/tr>/g;
  for (const match of html.matchAll(pattern)) {
    const description = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    rows.push({
      name: match[1],
      description,
      confirmation: /confirmation/i.test(description) || /confirmationToken/.test(match[0]),
      access: /preview|save|sync|generate|schedule|prepare|update|analyze|create/i.test(description) ? 'write' : 'read',
    });
  }
  return rows;
}

export function mcpInventory() {
  const result = spawnSync('curl', ['-fsSL', MCP_DOCS], { encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`could not fetch ${MCP_DOCS}: ${result.stderr || result.stdout || 'curl failed'}`);
  }
  const html = result.stdout;
  const marker = 'Tools with an API key only';
  const splitAt = html.indexOf(marker);
  if (splitAt < 0) throw new Error(`${MCP_DOCS} is missing the API-key-only tools section`);
  const tools = parseToolRows(html.slice(0, splitAt));
  const forbiddenHosted = parseToolRows(html.slice(splitAt)).map((tool) => tool.name);
  if (tools.length < 1) throw new Error(`${MCP_DOCS} did not list hosted tools`);
  return {
    source: MCP_DOCS,
    tools,
    forbiddenHosted,
  };
}

export function publishedDownloads() {
  return readJson('docs/published-downloads.json');
}

export function distributionMatrix() {
  return readJson('docs/distribution.json');
}

export function zipNames(zipPath) {
  const listing = spawnSync(
    'python3',
    ['-c', 'import sys, zipfile; print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))', zipPath],
    { encoding: 'utf8' },
  );
  if (listing.status !== 0) {
    throw new Error(listing.stderr || listing.stdout || `could not list ${zipPath}`);
  }
  return listing.stdout.trim().split('\n').filter(Boolean);
}

export function zipRead(zipPath, member) {
  const extracted = spawnSync(
    'python3',
    ['-c', 'import sys, zipfile; sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))', zipPath, member],
  );
  if (extracted.status !== 0) {
    throw new Error(extracted.stderr?.toString() || `could not read ${member} from ${zipPath}`);
  }
  return extracted.stdout;
}

export function sha256File(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

export function gitCommit() {
  const result = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) return 'unknown';
  return result.stdout.trim();
}

export function chatgptPluginDir(name) {
  return join(root, 'chatgpt', name);
}

export function hasChatgptPackaging(name) {
  return existsSync(join(chatgptPluginDir(name), 'plugin.json'))
    && existsSync(join(chatgptPluginDir(name), '.codex-plugin', 'plugin.json'))
    && existsSync(join(root, name, 'agents', 'openai.yaml'));
}

export function mentionedTools(text, allowed) {
  const mentioned = [...text.matchAll(/`([a-z][a-z0-9_]+)`/g)].map((match) => match[1]);
  return [...new Set(mentioned.filter((token) => allowed.has(token)))];
}

export function referencedSkillFiles(text) {
  return [...text.matchAll(/(?:\.\.\/|\.\/)?(?:skills\/)?[a-z0-9-]+\/SKILL\.md/g)].map((match) => match[0]);
}

export { dirname, existsSync, join, relative };
