# Athenous Claude Skills

Free marketing skills from Athenous. A skill is an instruction package. Installing a skill does not connect an Athenous account and does not give the assistant workspace data.

MCP is the optional connection to Athenous. After an eligible user signs in, the assistant can use only the tools that session actually lists.

These packages follow the [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx): a directory whose name matches the `name` field in `SKILL.md`.

## Start here

1. Pick a free standalone skill below.
2. Install it without an Athenous account.
3. Run it on your brief, export, or pasted page.
4. Connect Athenous only when you want workspace reads or a confirmed draft.
5. Upgrade only when a paid MCP capability is actually required.

Product: [athenous.io](https://athenous.io) · App: [app.athenous.io](https://app.athenous.io) · Hosted MCP: `https://mcp.athenous.io/mcp`

## Free standalone skills

These six skills plan, draft, or critique from what you provide. No Athenous account is required.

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

Available, Packaged, and Documented are not Tested. See [docs/distribution.json](docs/distribution.json) and [docs/ownership.md](docs/ownership.md).

## Connected Athenous skills

These workflows ship in the Claude plugin. They still work from a paste or export when Athenous is not connected. When MCP tools are listed, they can read the bound workspace.

| Skill | Ask for | Account needed? |
| --- | --- | --- |
| `athenous-weekly-plan` | "What should we post next week?" | Optional. Calendar reads and draft saves need MCP |
| `athenous-launch-kit` | "Announce this on LinkedIn, X and Instagram." | Optional. Draft saves need MCP |
| `athenous-performance-recap` | "How did our posts do this week?" | Optional. Synced metrics need MCP |
| `athenous-campaign-check` | "Check our active ad campaigns." | Optional. Campaign reads need MCP. Read-only |
| `athenous-spy-workspace` | "Open the saved Spy analysis for this workspace." | Optional. Workspace Spy tools need MCP |
| `athenous-competitor-research` | "Compare these two competitor pages." | No. Pasted evidence is enough |
| `athenous-ad-intelligence` | "What do these saved ads say?" | No |
| `athenous-creative-analysis` | "Which hook repeats in these creatives?" | No |
| `athenous-social-media-spy` | "What topics repeat in these posts?" | No |
| `athenous-landing-page-analyst` | "Read the offer and CTA on this landing page." | No |
| `athenous-competitor-monitoring` | "What changed on this watchlist?" | No for a paste. Watchlist reads need MCP |
| `athenous-campaign-strategist` | "Draft an original campaign brief from this research." | No |
| `athenous-agency-intelligence-report` | "Draft a private client report from saved Spy research." | No |
| `athenous-market-research` | "What can we say from these pages, and what is still unknown?" | No |
| `athenous-campaign-opportunity` | "Which original angle should we test against our own results?" | No. Own metrics need MCP or an export |

`athenous-core` is shared internal guidance for the connected skills. It is not a user-facing skill and is not listed in the plugin manifest.

Standalone Spy stays `athenous-spy`. The connected workflow is `athenous-spy-workspace`. See [docs/architecture.md](docs/architecture.md).

The ten Spy research skills work from pasted evidence with no account. They are not separate downloads, and they do not replace the Athenous Spy ZIP.

## Athenous MCP

A skill does not gain workspace access just because it is installed. Connect Athenous only when you want authorized reads or a confirmed write.

In Claude Code:

```bash
/plugin marketplace add Athenous/claude-skills
/plugin install athenous@athenous
```

Then sign in when Claude asks, or type `/mcp`. There is no API key to set. Hosted MCP URL: `https://mcp.athenous.io/mcp`.

Guides:

- Claude: https://athenous.io/integrations/mcp/claude/
- Cursor: https://athenous.io/integrations/mcp/cursor/
- ChatGPT: https://athenous.io/integrations/mcp/chatgpt/
- Other clients: https://athenous.io/integrations/mcp/

Connecting needs a Starter, API, Pro, Agency, or Enterprise plan. Free accounts cannot connect. Starter includes workspace reads and saved brand voice, up to 100 requests a day. With write access, Starter can sync post metrics and save confirmed new drafts. Ad campaign tools, caption generation, brand-voice writes, and Spy analyze or save need the API, Pro, Agency, or Enterprise plan and write access.

When you connect, the assistant can read the workspace chosen at sign-in, including posts, campaigns, connected accounts, synced analytics, and brand voice. If you approve write access, it can save new drafts after you confirm each preview. When listed, it can also update an existing draft title or body after confirmation. It does not publish posts, launch campaigns, change budgets, crawl websites, or report live rankings. Review and approve publishing and campaign changes in the Athenous web app.

The plugin runs no scripts and contacts no server other than `mcp.athenous.io` and the Athenous sign-in. See the [privacy policy](https://athenous.io/privacy-policy/).

Create a workspace: [app.athenous.io/register](https://app.athenous.io/register). Use a paid capability only when the workflow needs a tool that your current plan does not list.

## Install in Claude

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

Connecting Athenous is separate. Free accounts cannot connect hosted MCP. A read-only connection can read listed workspace data and cannot save or sync.

## What a skill does not do

A skill plans, drafts, and critiques from the brief you give it. It does not publish, launch ads, change budgets, crawl websites, or report live rankings. Supported account actions require an Athenous MCP connection and an eligible plan.

## Validate and package

```bash
node scripts/validate.mjs
node --test scripts/*.test.mjs
node scripts/package.mjs
```

`node scripts/package.mjs` also writes `dist/release-manifest.json`. That file is generated. It is not a GitHub release.

See [docs/release.md](docs/release.md) for versioning.

## License

© 2026 Athenous. The twenty-two `SKILL.md` files are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may share and adapt the instructions, including commercially. See [LICENSE](LICENSE) for scope and terms. This license does not grant access to Athenous services.

The `.agents/skills/athenous-spy/SKILL.md` copy is the same standalone Spy instructions, kept for client discovery. It is not a twenty-third skill.

Example attribution for a modified skill (replace the example change with your own):

> Adapted from [SEO Strategist](https://github.com/Athenous/claude-skills/tree/main/athenous-seo-strategist), © 2026 Athenous, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: translated the prompts into French.
