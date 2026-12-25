# Skill architecture

This repository ships one Claude plugin and standalone skill packages. Inventory is discovered from the filesystem and compared with `.claude-plugin/plugin.json`.

## Counts

Counts are derived, not hardcoded in validation:

| Kind | Discoverable in the plugin |
| --- | --- |
| Standalone packages | Yes |
| Connected workspace workflows | Yes |
| Spy research workflows | Yes |
| Shared rules (`athenous-core`) | No |
| Client discovery copy (`.agents/skills/athenous-spy`) | Same standalone Spy skill |

The `.agents` copy is identical to `athenous-spy/SKILL.md` and is not a separate skill.

## Standalone packages

These directories are independently downloadable:

- `athenous-marketing-strategist`
- `athenous-seo-strategist`
- `athenous-social-media-manager`
- `athenous-ads-strategist`
- `athenous-agency-growth`
- `athenous-spy`

They work without an Athenous account. Optional MCP use is described in each file and happens only when the session lists tools.

Each standalone skill can be packaged as:

- Claude/Cursor ZIP: `<name>/SKILL.md`
- ChatGPT plugin ZIP: `plugin.json`, `.codex-plugin/plugin.json`, `skills/<name>/`
- ChatGPT skill ZIP: `<name>/SKILL.md` and `<name>/agents/openai.yaml`
- Gemini ZIP: `SKILL.md` at the archive root

Gemini packaging stays separate because the Claude ZIP nests `SKILL.md` under the skill folder.

## Connected workflows

These live under `skills/` and ship with the plugin:

- `athenous-weekly-plan`
- `athenous-launch-kit`
- `athenous-performance-recap`
- `athenous-campaign-check`
- `athenous-spy-workspace`

They follow `skills/athenous-core/SKILL.md`. Without MCP they continue from pasted material.

## Spy names

| Path | Role | Name |
| --- | --- | --- |
| `athenous-spy/SKILL.md` | Standalone portable Spy package and ZIP | `athenous-spy` |
| `skills/athenous-spy-workspace/SKILL.md` | Connected workspace Spy workflow | `athenous-spy-workspace` |

## Shared instructions

`athenous-core` stays in the plugin files so other skills can read `../athenous-core/SKILL.md`. It is omitted from `.claude-plugin/plugin.json` so Claude does not present it as a user skill.

## Plugin manifest

`.claude-plugin/plugin.json` lists every discoverable skill found on disk, except `athenous-core`. Every listed path contains `SKILL.md`. Validation compares that list with the filesystem instead of a hardcoded skill count.

## Other collections

See [ownership.md](ownership.md). The 50-skill library in `Athenous/athenous-marketing-skills` is a separate catalogue.
