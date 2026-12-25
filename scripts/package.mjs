import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  gitCommit,
  hasChatgptPackaging,
  inventory,
  publishedDownloads,
  root,
  sha256File,
} from './lib.mjs';

const dist = join(root, 'dist');

function zip(dest, members) {
  const payload = JSON.stringify({ dest, members });
  const result = spawnSync('python3', ['-c', `
import json, pathlib, zipfile, sys
spec = json.loads(sys.stdin.read())
dest = pathlib.Path(spec["dest"])
dest.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED) as zf:
    for src, name in spec["members"]:
        info = zipfile.ZipInfo(name)
        info.date_time = (1980, 1, 1, 0, 0, 0)
        info.compress_type = zipfile.ZIP_DEFLATED
        with open(src, "rb") as fh:
            zf.writestr(info, fh.read())
with zipfile.ZipFile(dest) as zf:
    names = zf.namelist()
print("\\n".join(names))
`], { input: payload, encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `zip failed for ${dest}`);
  }
  return result.stdout.trim().split('\n').filter(Boolean);
}

function publishedStatus(skill, version, platform) {
  const published = publishedDownloads();
  const match = published.current.find((entry) => (
    entry.skill === skill && entry.version === version && entry.platform === platform
  ));
  return match ? 'published' : 'unpublished';
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const { standalone } = inventory();
const built = [];
const packages = [];
const commit = gitCommit();

for (const skill of standalone) {
  const name = skill.name;
  const skillFile = join(root, name, 'SKILL.md');
  if (!existsSync(skillFile)) throw new Error(`missing ${name}/SKILL.md`);

  const claudeZip = join(dist, `${name}.zip`);
  const claudeNames = zip(claudeZip, [[skillFile, `${name}/SKILL.md`]]);
  if (claudeNames.join() !== `${name}/SKILL.md`) {
    throw new Error(`unexpected Claude/Cursor layout for ${name}: ${claudeNames.join(', ')}`);
  }
  built.push(claudeZip);
  packages.push({
    skill: name,
    version: skill.version,
    platform: 'claude-cursor',
    sourceCommit: commit,
    packageFilename: `${name}.zip`,
    sha256: sha256File(claudeZip),
    publicationStatus: publishedStatus(name, skill.version, 'claude-cursor'),
    compatibilityVerification: 'not_tested',
  });

  const geminiZip = join(dist, `${name}-gemini.zip`);
  const geminiNames = zip(geminiZip, [[skillFile, 'SKILL.md']]);
  if (geminiNames.join() !== 'SKILL.md') {
    throw new Error(`unexpected Gemini ZIP layout for ${name}: ${geminiNames.join(', ')}`);
  }
  built.push(geminiZip);
  packages.push({
    skill: name,
    version: skill.version,
    platform: 'gemini',
    sourceCommit: commit,
    packageFilename: `${name}-gemini.zip`,
    sha256: sha256File(geminiZip),
    publicationStatus: publishedStatus(name, skill.version, 'gemini'),
    compatibilityVerification: 'not_tested',
  });

  if (!hasChatgptPackaging(name)) {
    throw new Error(`missing ChatGPT packaging files for ${name}`);
  }

  const yaml = join(root, name, 'agents', 'openai.yaml');
  const pluginJson = join(root, 'chatgpt', name, 'plugin.json');
  const codexJson = join(root, 'chatgpt', name, '.codex-plugin', 'plugin.json');

  const chatgptSkill = join(dist, `${name}-chatgpt-skill.zip`);
  const chatgptSkillNames = zip(chatgptSkill, [
    [skillFile, `${name}/SKILL.md`],
    [yaml, `${name}/agents/openai.yaml`],
  ]);
  if (!chatgptSkillNames.includes(`${name}/SKILL.md`) || !chatgptSkillNames.includes(`${name}/agents/openai.yaml`)) {
    throw new Error(`unexpected ChatGPT skill ZIP layout for ${name}: ${chatgptSkillNames.join(', ')}`);
  }
  built.push(chatgptSkill);
  packages.push({
    skill: name,
    version: skill.version,
    platform: 'chatgpt-skill',
    sourceCommit: commit,
    packageFilename: `${name}-chatgpt-skill.zip`,
    sha256: sha256File(chatgptSkill),
    publicationStatus: publishedStatus(name, skill.version, 'chatgpt-skill'),
    compatibilityVerification: 'not_tested',
  });

  const chatgptPlugin = join(dist, `${name}-chatgpt.zip`);
  const chatgptPluginNames = zip(chatgptPlugin, [
    [pluginJson, 'plugin.json'],
    [codexJson, '.codex-plugin/plugin.json'],
    [skillFile, `skills/${name}/SKILL.md`],
    [yaml, `skills/${name}/agents/openai.yaml`],
  ]);
  for (const required of ['plugin.json', '.codex-plugin/plugin.json', `skills/${name}/SKILL.md`]) {
    if (!chatgptPluginNames.includes(required)) {
      throw new Error(`ChatGPT plugin ZIP for ${name} missing ${required}`);
    }
  }
  built.push(chatgptPlugin);
  packages.push({
    skill: name,
    version: skill.version,
    platform: 'chatgpt-plugin',
    sourceCommit: commit,
    packageFilename: `${name}-chatgpt.zip`,
    sha256: sha256File(chatgptPlugin),
    publicationStatus: publishedStatus(name, skill.version, 'chatgpt-plugin'),
    compatibilityVerification: 'not_tested',
  });
}

const manifest = {
  generatedAt: new Date().toISOString(),
  sourceCommit: commit,
  note: 'Generated packages are not a release. Published versioned ZIP URLs stay immutable. Do not overwrite them or create a GitHub release without explicit approval.',
  packages,
};

writeFileSync(join(dist, 'MANIFEST.txt'), `${built.map((path) => path.replace(`${root}`, '')).join('\n')}\n`);
writeFileSync(join(dist, 'release-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${built.length} packages to dist/`);
for (const path of built) console.log(path.replace(root, ''));
console.log('dist/release-manifest.json');
