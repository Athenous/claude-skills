import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');

const STANDALONE = [
  'athenous-marketing-strategist',
  'athenous-seo-strategist',
  'athenous-social-media-manager',
  'athenous-ads-strategist',
  'athenous-agency-growth',
  'athenous-spy',
];

function zip(dest, members) {
  const payload = JSON.stringify({ dest, members });
  const result = spawnSync('python3', ['-c', `
import json, pathlib, zipfile, sys
spec = json.loads(sys.stdin.read())
dest = pathlib.Path(spec["dest"])
dest.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED) as zf:
    for src, name in spec["members"]:
        zf.write(src, name)
with zipfile.ZipFile(dest) as zf:
    names = zf.namelist()
print("\\n".join(names))
`], { input: payload, encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `zip failed for ${dest}`);
  }
  return result.stdout.trim().split('\n').filter(Boolean);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const built = [];

for (const name of STANDALONE) {
  const skill = join(root, name, 'SKILL.md');
  if (!existsSync(skill)) throw new Error(`missing ${name}/SKILL.md`);
  const dest = join(dist, `${name}.zip`);
  const names = zip(dest, [[skill, `${name}/SKILL.md`]]);
  if (names.join() !== `${name}/SKILL.md`) {
    throw new Error(`unexpected layout for ${name}: ${names.join(', ')}`);
  }
  built.push(dest);
}

const spySkill = join(root, 'athenous-spy', 'SKILL.md');
const spyYaml = join(root, 'athenous-spy', 'agents', 'openai.yaml');
const spyPlugin = join(root, 'chatgpt', 'athenous-spy', 'plugin.json');
const spyCodex = join(root, 'chatgpt', 'athenous-spy', '.codex-plugin', 'plugin.json');

const gemini = join(dist, 'athenous-spy-gemini.zip');
const geminiNames = zip(gemini, [[spySkill, 'SKILL.md']]);
if (geminiNames.join() !== 'SKILL.md') throw new Error(`unexpected Gemini ZIP layout: ${geminiNames.join(', ')}`);
built.push(gemini);

const chatgptSkill = join(dist, 'athenous-spy-chatgpt-skill.zip');
const chatgptSkillNames = zip(chatgptSkill, [
  [spySkill, 'athenous-spy/SKILL.md'],
  [spyYaml, 'athenous-spy/agents/openai.yaml'],
]);
if (!chatgptSkillNames.includes('athenous-spy/SKILL.md') || !chatgptSkillNames.includes('athenous-spy/agents/openai.yaml')) {
  throw new Error(`unexpected ChatGPT skill ZIP layout: ${chatgptSkillNames.join(', ')}`);
}
built.push(chatgptSkill);

const chatgptPlugin = join(dist, 'athenous-spy-chatgpt.zip');
const chatgptPluginNames = zip(chatgptPlugin, [
  [spyPlugin, 'plugin.json'],
  [spyCodex, '.codex-plugin/plugin.json'],
  [spySkill, 'skills/athenous-spy/SKILL.md'],
  [spyYaml, 'skills/athenous-spy/agents/openai.yaml'],
]);
for (const required of ['plugin.json', '.codex-plugin/plugin.json', 'skills/athenous-spy/SKILL.md']) {
  if (!chatgptPluginNames.includes(required)) {
    throw new Error(`ChatGPT plugin ZIP missing ${required}`);
  }
}
built.push(chatgptPlugin);

writeFileSync(join(dist, 'MANIFEST.txt'), `${built.map((path) => path.replace(`${root}`, '')).join('\n')}\n`);
console.log(`Wrote ${built.length} packages to dist/`);
for (const path of built) console.log(path.replace(root, ''));
