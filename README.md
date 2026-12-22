# Athenous Claude Skills

Free marketing skills for Claude. Each skill is a workflow Claude can follow without an Athenous account. Connecting Athenous through MCP is optional and is documented on [athenous.io](https://athenous.io/integrations/mcp/claude/). Athenous Spy 1.0.3 also installs in Cursor, ChatGPT, and Gemini from the same `SKILL.md`. ChatGPT web uploads a plugin ZIP.

These packages follow the [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx): a directory whose name matches the `name` field in `SKILL.md`, packaged as a ZIP with that directory at the top level.

The five original standalone packages are version 1.0.1. Versioned `v1.0.0` URLs remain immutable for earlier downloads. Athenous Spy 1.0.3 uses the same `SKILL.md` in Claude, Cursor, ChatGPT, and Gemini. The earlier Spy `v1.0.1` and `v1.0.2` ZIPs stay unchanged.

## Install everything as a plugin

The `athenous` plugin contains the standalone skills, the connected-workspace skills, and the Athenous MCP connection. In Claude Code:

```bash
/plugin marketplace add Athenous/claude-skills
/plugin install athenous@athenous
```

| Connected skill | Ask for |
| --- | --- |
| `athenous-weekly-plan` | "What should we post next week?" |
| `athenous-launch-kit` | "Announce this on LinkedIn, X and Instagram." |
| `athenous-performance-recap` | "How did our posts do this week?" |
| `athenous-campaign-check` | "Check our active ad campaigns." |
| `athenous-spy` | "Analyze this competitor landing page." |
| `athenous-core` | Shared rules the other connected skills follow |
| `athenous-competitor-research` | "Compare these two competitor pages." |
| `athenous-ad-intelligence` | "What do these saved ads say?" |
| `athenous-creative-analysis` | "Which hook repeats in these creatives?" |
| `athenous-social-media-spy` | "What topics repeat in these posts?" |
| `athenous-landing-page-analyst` | "Read the offer and CTA on this landing page." |
| `athenous-competitor-monitoring` | "What changed on this watchlist?" |
| `athenous-campaign-strategist` | "Draft an original campaign brief from this research." |
| `athenous-agency-intelligence-report` | "Draft a private client report from saved Spy research." |
| `athenous-market-research` | "What can we say from these pages, and what is still unknown?" |
| `athenous-campaign-opportunity` | "Which original angle should we test against our own results?" |

The ten Spy workflow skills work from pasted evidence with no account. When hosted MCP lists a Spy tool, they use that tool. They are not separate downloads, and they do not replace the Athenous Spy 1.0.3 ZIP.

To use your workspace, sign in to Athenous when Claude asks (`/mcp` in Claude Code). There is no API key to set. Connecting needs a Starter, Pro, Agency or Enterprise plan. Free accounts cannot connect, and the standalone skills work without connecting.

**What is shared:** when you connect, Claude can read the workspace you choose at sign-in, including posts, campaigns, connected accounts, synced analytics and brand voice. If you approve write access, it can save new drafts after you confirm each preview. The plugin runs no scripts and contacts no server other than `mcp.athenous.io` and the Athenous sign-in. See the [privacy policy](https://athenous.io/privacy-policy/).

## Standalone packages

| Skill | Directory | Versioned download |
| --- | --- | --- |
| Marketing Strategist | `athenous-marketing-strategist/` | https://athenous.io/claude-skills/downloads/v1.0.1/athenous-marketing-strategist.zip |
| SEO Strategist | `athenous-seo-strategist/` | https://athenous.io/claude-skills/downloads/v1.0.1/athenous-seo-strategist.zip |
| Social Media Manager | `athenous-social-media-manager/` | https://athenous.io/claude-skills/downloads/v1.0.1/athenous-social-media-manager.zip |
| Ads Strategist | `athenous-ads-strategist/` | https://athenous.io/claude-skills/downloads/v1.0.1/athenous-ads-strategist.zip |
| Agency Growth | `athenous-agency-growth/` | https://athenous.io/claude-skills/downloads/v1.0.1/athenous-agency-growth.zip |
| Athenous Spy | `athenous-spy/` | https://athenous.io/claude-skills/downloads/v1.0.3/athenous-spy.zip |

The same bytes are also published at `https://athenous.io/claude-skills/downloads/<package>.zip` for the current release. A versioned URL does not change after it is published.

Landing pages:

- https://athenous.io/claude-skills/
- https://athenous.io/claude-skills/marketing-strategist/
- https://athenous.io/claude-skills/seo-strategist/
- https://athenous.io/claude-skills/social-media-manager/
- https://athenous.io/claude-skills/ads-strategist/
- https://athenous.io/claude-skills/agency-growth/
- https://athenous.io/claude-skills/spy/

## Install in Claude

Checked against Claude’s help center on 16 December 2026 ([Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)).

1. Download the ZIP for one skill. No Athenous account is required.
2. Open [Claude](https://claude.ai).
3. Go to Settings → Capabilities and turn on Code execution and file creation (also labeled Create and edit files). On Team and Enterprise, an owner enables code execution and Skills under Organization settings → Plugins & skills → Policy.
4. Open Plugins in the sidebar, or go to [claude.ai/plugins](https://claude.ai/plugins). Choose Add, then Upload plugin, and select the ZIP. If the sidebar still says Customize, open Customize → Skills, choose +, then Upload a skill.
5. Check **Your plugins** for the skill. Enable it if needed, then choose **Try in chat**.
6. Try a prompt from the skill’s landing page, or type `/` and select the skill.

The skill `name` must match the folder inside the ZIP. Do not rename the folder.

## Install Athenous Spy in Cursor, ChatGPT, and Gemini

The Spy `SKILL.md` is the same file. Only the install location changes. No Athenous account is required.

**Cursor.** Unzip `athenous-spy.zip` and copy the `athenous-spy` folder into `.agents/skills/` or `.cursor/skills/` in the project, or into `~/.agents/skills/` for every local project. Type `/` in Agent chat and select `athenous-spy`. Cursor also loads `.claude/skills/`. Official reference: [Agent Skills](https://cursor.com/docs/skills).

**ChatGPT.** On ChatGPT web, open Plugins → Add → Upload plugin archive, and select `athenous-spy-chatgpt.zip` from [athenous.io](https://athenous.io/claude-skills/spy/#install). That archive contains `plugin.json` and `skills/athenous-spy/SKILL.md`. If the Skills tab is available, upload `athenous-spy-chatgpt-skill.zip`, which contains `athenous-spy/SKILL.md` and `athenous-spy/agents/openai.yaml`. Codex can also load the unzipped skill folder from `.agents/skills/`. Official references: [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) and [Package your plugin](https://developers.openai.com/plugins/build/plugins).

**Gemini.** In the Gemini app, open Customize → Skills → Create Upload, and upload `SKILL.md` or a ZIP whose main folder contains `SKILL.md`. The Claude ZIP nests `SKILL.md` under `athenous-spy/`, so Gemini Apps should receive the raw `SKILL.md` or the Gemini ZIP. In Gemini CLI, copy the folder to `.gemini/skills/athenous-spy/` or `.agents/skills/athenous-spy/`, or run `gemini skills install https://github.com/Athenous/claude-skills --path athenous-spy`. Official references: [Gemini Apps skills](https://support.google.com/gemini/answer/17094296) and [Gemini CLI skills](https://geminicli.com/docs/cli/skills/).

Connecting Athenous is separate. Use the MCP guide for that client: [Cursor](https://athenous.io/integrations/mcp/cursor/), [ChatGPT](https://athenous.io/integrations/mcp/chatgpt/), or the Gemini CLI steps on the [MCP page](https://athenous.io/integrations/mcp/). Free accounts cannot connect hosted MCP.

## What a skill does not do

A skill plans, drafts, and critiques from the brief you give it. It does not publish, launch ads, change budgets, crawl websites, or report live rankings. Supported account actions through Claude require an Athenous MCP connection and an eligible plan. Review and approve publishing and campaign changes in the Athenous web app.

## License

© 2026 Athenous. The twenty-two `SKILL.md` files are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may share and adapt the instructions, including commercially. See [LICENSE](LICENSE) for scope and terms. This license does not grant access to Athenous services.

Example attribution for a modified skill (replace the example change with your own):

> Adapted from [SEO Strategist](https://github.com/Athenous/claude-skills/tree/main/athenous-seo-strategist), © 2026 Athenous, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: translated the prompts into French.
