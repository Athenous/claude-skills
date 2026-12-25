# Skill architecture

This repository ships one Claude plugin and six standalone skill packages.

## Counts

| Kind | Count | Discoverable in the plugin |
| --- | --- | --- |
| Standalone packages | 6 | Yes |
| Connected workspace workflows | 5 | Yes |
| Spy research workflows | 10 | Yes |
| Shared rules | 1 (`athenous-core`) | No |
| Client discovery copy | 1 (`.agents/skills/athenous-spy`) | Same standalone Spy skill |

Unique skill names: 22. `SKILL.md` files covered by LICENSE: 22. The `.agents` copy is identical to `athenous-spy/SKILL.md` and is not a separate skill.

## Standalone packages

These directories are independently downloadable:

- `athenous-marketing-strategist`
- `athenous-seo-strategist`
- `athenous-social-media-manager`
- `athenous-ads-strategist`
- `athenous-agency-growth`
- `athenous-spy`

They work without an Athenous account. Optional MCP use is described in each file and happens only when the session lists tools.

## Connected workflows

These live under `skills/` and ship with the plugin:

- `athenous-weekly-plan`
- `athenous-launch-kit`
- `athenous-performance-recap`
- `athenous-campaign-check`
- `athenous-spy-workspace`

They follow `skills/athenous-core/SKILL.md`. Without MCP they continue from pasted material.

## Spy names

Two different jobs used to declare `name: athenous-spy`:

| Path | Role | Name now |
| --- | --- | --- |
| `athenous-spy/SKILL.md` | Standalone portable Spy package and ZIP | `athenous-spy` |
| `skills/athenous-spy-workspace/SKILL.md` | Connected workspace Spy workflow | `athenous-spy-workspace` |

The standalone ZIP, ChatGPT plugin ZIP, Gemini install path, and `.agents/skills/athenous-spy` copy stay on `athenous-spy`. Renaming the connected workflow avoids a plugin name collision and does not change the published standalone install route.

## Shared instructions

`athenous-core` stays in the plugin files so other skills can read `../athenous-core/SKILL.md`. It is omitted from `.claude-plugin/plugin.json` so Claude does not present it as a user skill.

## Plugin manifest

`.claude-plugin/plugin.json` lists every discoverable skill: 6 standalone + 5 connected + 10 Spy research skills. Every listed path contains `SKILL.md`.
