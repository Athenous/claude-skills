# Changelog

## Spy 1.0.3 — 2026-12-21

- Added a ChatGPT plugin ZIP with `plugin.json`, `.codex-plugin/plugin.json`, and `skills/athenous-spy/`.
- Added `agents/openai.yaml` for ChatGPT skill upload and Codex UI metadata.
- Left the Spy `v1.0.1` and `v1.0.2` ZIPs unchanged.

## Spy 1.0.2 — 2026-12-21

- Made the standalone Athenous Spy skill client-neutral so the same `SKILL.md` installs in Claude, Cursor, ChatGPT, and Gemini.
- Pointed optional MCP connection steps at the guide for the client in use.
- Left the Spy `v1.0.1` ZIP unchanged.

## Plugin 1.1.0 — unreleased

- Added the `athenous` plugin: the five standalone skills plus weekly plan, launch kit, performance recap and campaign check for a connected workspace.
- Added Athenous Spy as a standalone skill and as a connected-workspace skill.
- The plugin connects to Athenous with OAuth. It does not use an API key.
- Licensed the connected-workspace skills, including Spy, under [CC BY 4.0](LICENSE).
- Added ten Spy workflow skills under `skills/`. They work from pasted evidence and are not separate downloads. The Spy 1.0.3 ZIP stays unchanged.
- The five original standalone `SKILL.md` files and their 1.0.1 ZIPs are unchanged. Spy ZIP and landing pages are Phase 4.

## 1.0.1 — 2026-12-16

- Clarified what each Skill can do from a brief and when an optional Athenous connection is useful.
- Distinguished draft preparation from publishing and campaign recommendations from live changes.
- Licensed the five `SKILL.md` files under [CC BY 4.0](LICENSE). The license notice does not change the published ZIPs.

## 1.0.0 — 2026-12-16

- First packages: Marketing Strategist, SEO Strategist, Social Media Manager, Ads Strategist, and Agency Growth.
- Each package is a single `SKILL.md` whose `name` matches the directory.
- Skills work without an Athenous account. MCP is documented as optional connectivity, not as part of the skill file.
