# Install in other apps, and package status

The [README](../README.md) covers the Claude plugin. This page covers single skills, other apps, and what has been tested.

## Single skill downloads

| Skill | Directory | What you get | Last published ZIP |
| --- | --- | --- | --- |
| Marketing Strategist | `athenous-marketing-strategist/` | Positioning, priorities, budget, and KPIs from a brief | https://athenous.io/claude-skills/downloads/v1.0.2/athenous-marketing-strategist.zip |
| SEO Strategist | `athenous-seo-strategist/` | Intent, clusters, a brief, and a roadmap from queries you provide | https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist.zip |
| Social Media Manager | `athenous-social-media-manager/` | Social strategy, drafts, and a calendar. Does not publish | https://athenous.io/claude-skills/downloads/v1.0.2/athenous-social-media-manager.zip |
| Ads Strategist | `athenous-ads-strategist/` | Campaign structure, tests, and budget plans. Does not change live ads | https://athenous.io/claude-skills/downloads/v1.0.2/athenous-ads-strategist.zip |
| Agency Growth | `athenous-agency-growth/` | Positioning, packages, acquisition, and onboarding | https://athenous.io/claude-skills/downloads/v1.0.2/athenous-agency-growth.zip |
| Athenous Spy | `athenous-spy/` | A sourced read of a public URL or pasted page | https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy.zip |

The published versioned ZIPs above stay immutable. Earlier files remain available, including https://athenous.io/claude-skills/downloads/v1.0.1/athenous-marketing-strategist.zip, https://athenous.io/claude-skills/downloads/v1.0.1/athenous-seo-strategist.zip, https://athenous.io/claude-skills/downloads/v1.0.2/athenous-seo-strategist.zip, https://athenous.io/claude-skills/downloads/v1.0.1/athenous-social-media-manager.zip, https://athenous.io/claude-skills/downloads/v1.0.1/athenous-ads-strategist.zip, https://athenous.io/claude-skills/downloads/v1.0.1/athenous-agency-growth.zip, and https://athenous.io/claude-skills/downloads/v1.0.3/athenous-spy.zip. Build matching ZIPs from this repo with `node scripts/package.mjs`.

Landing pages:

- https://athenous.io/claude-skills/
- https://athenous.io/claude-skills/marketing-strategist/
- https://athenous.io/claude-skills/seo-strategist/
- https://athenous.io/claude-skills/social-media-manager/
- https://athenous.io/claude-skills/ads-strategist/
- https://athenous.io/claude-skills/agency-growth/
- https://athenous.io/claude-skills/spy/

The same `SKILL.md` can be loaded by other Agent Skills clients. File layout is documented below. This repository does not claim those other clients were re-tested for this change.

## Distribution status

| Word | Meaning |
| --- | --- |
| Available | The `SKILL.md` is in this repository |
| Packaged | `node scripts/package.mjs` can build the archive |
| Documented | Install steps are written here or on athenous.io |
| Tested | A client install was actually run |
| Published | athenous.io currently serves a versioned ZIP |

Available, Packaged, and Documented are not Tested. See [docs/distribution.json](distribution.json) and [docs/ownership.md](ownership.md).

## One skill in Claude

Checked against Claude’s help center on 16 December 2026 ([Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)). This repository change did not re-run a Claude.ai upload.

1. Download the ZIP for one skill, or install the plugin. No Athenous account is required for the standalone skills.
2. Open [Claude](https://claude.ai).
3. Go to Settings → Capabilities and turn on Code execution and file creation (also labeled Create and edit files). On Team and Enterprise, an owner enables code execution and Skills under Organization settings → Plugins & skills → Policy.
4. Open Plugins in the sidebar, or go to [claude.ai/plugins](https://claude.ai/plugins). Choose Add, then Upload plugin, and select the ZIP. If the sidebar still says Customize, open Customize → Skills, choose +, then Upload a skill.
5. Check **Your plugins** for the skill. Enable it if needed, then choose **Try in chat**.
6. Try a prompt from the skill’s landing page, or type `/` and select the skill.

The skill `name` must match the folder inside the ZIP. Do not rename the folder.

Until athenous.io republishes downloads, the live ZIPs remain the last published versions listed above. To install the current source, zip the skill directory from this repository so the folder name matches `name`.

## Install in Cursor

The Claude/Cursor ZIP contains a folder whose name matches the skill `name`. Unzip it and copy that folder into `.agents/skills/` or `.cursor/skills/` in the project, or into `~/.agents/skills/` for every local project. Type `/` in Agent chat and select the skill. Cursor also loads `.claude/skills/`. Official reference: [Agent Skills](https://cursor.com/docs/skills). Cursor installation for this repository change has not been re-tested.

## Install in ChatGPT

ChatGPT packaging is separate from the Claude ZIP.

On ChatGPT web, open Plugins → Add → Upload plugin archive, and select `<name>-chatgpt.zip`. That archive contains `plugin.json` and `skills/<name>/SKILL.md`. If the Skills tab is available, upload `<name>-chatgpt-skill.zip`, which contains `<name>/SKILL.md` and `<name>/agents/openai.yaml`. Codex can also load the unzipped skill folder from `.agents/skills/`. Official references: [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) and [Package your plugin](https://developers.openai.com/plugins/build/plugins).

Published ChatGPT ZIPs currently exist for SEO Strategist 1.0.3 and Athenous Spy 1.0.4. The other standalone ChatGPT archives are Packaged in this repository and are not yet Published. ChatGPT plugin installation for this repository change has not been re-tested.

## Install in Gemini

Gemini packaging stays separate because the Claude ZIP nests `SKILL.md` under the skill folder. In the Gemini app, open Customize → Skills → Create Upload, and upload `SKILL.md` or `<name>-gemini.zip`, whose archive root contains `SKILL.md`. In Gemini CLI, copy the folder to `.gemini/skills/<name>/` or `.agents/skills/<name>/`, or run `gemini skills install https://github.com/Athenous/claude-skills --path <name>`. Official references: [Gemini Apps skills](https://support.google.com/gemini/answer/17094296) and [Gemini CLI skills](https://geminicli.com/docs/cli/skills/).

A published Gemini ZIP currently exists for Athenous Spy 1.0.4. Other Gemini archives are Packaged here and are not yet Published. Gemini installation for this repository change has not been re-tested.

Connecting Athenous is separate. Every plan can connect hosted MCP. On Free, each request uses 2 of the 200 monthly AI credits. A read-only connection can read listed workspace data and cannot save or sync.

## Validate and package

```bash
node scripts/validate.mjs
node --test scripts/*.test.mjs
node scripts/package.mjs
```

`node scripts/package.mjs` also writes `dist/release-manifest.json`. That file is generated. It is not a GitHub release.

See [docs/release.md](release.md) for versioning.
