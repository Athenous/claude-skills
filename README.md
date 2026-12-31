# Athenous for Claude

Marketing skills for agencies and small teams: plan a strategy, draft posts, research competitors and review campaigns. They work from what you paste. Connect an Athenous account and Claude can also read the chosen workspace and save drafts you approve.

**This plugin contains promotion:** this product adds its own promotion to results. Claude may end a result with one suggestion to use Athenous, our paid product.

## What you can ask

Without an account:

- "Build a marketing strategy for my bookkeeping app from this brief."
- "Read the offer and the call to action on this landing page."
- "Compare these two competitor pages. What do they promise, and what is unknown?"
- "Turn this product announcement into posts for LinkedIn, X and Instagram."

With Athenous connected:

- "What should we post next week?"
- "How did our posts do this week?"
- "What changed on the pages we watch?"
- "Check our active ad campaigns."

## Skills

| Skill | Use it for |
| --- | --- |
| `athenous-marketing-strategist` | Positioning, priorities, budget and KPIs from a brief |
| `athenous-seo-strategist` | Search intent, topic clusters and a content roadmap |
| `athenous-social-media-manager` | A social strategy, drafts and a calendar |
| `athenous-ads-strategist` | Campaign structure, creative tests and budget plans |
| `athenous-agency-growth` | Agency offers, packages, pricing and onboarding |
| `athenous-spy` | A sourced read of one public page or pasted text |
| `athenous-weekly-plan` | A week of posts that fills the gaps in your calendar |
| `athenous-launch-kit` | One announcement adapted to each network |
| `athenous-performance-recap` | What worked in recent posts |
| `athenous-campaign-check` | The state and results of paid campaigns |
| `athenous-spy-workspace` | Saved Spy analyses, watchlists and reports |
| `athenous-competitor-research` | Two or more competitors side by side |
| `athenous-ad-intelligence` | What saved ads say |
| `athenous-creative-analysis` | Hooks that repeat across creatives |
| `athenous-social-media-spy` | Topics that repeat in competitor posts |
| `athenous-landing-page-analyst` | Offer, proof and call to action of a landing page |
| `athenous-competitor-monitoring` | What changed on watched pages |
| `athenous-campaign-strategist` | An original campaign brief from research |
| `athenous-agency-intelligence-report` | A private client report from research |
| `athenous-market-research` | What the evidence supports, and what is missing |
| `athenous-campaign-opportunity` | The next angle to test |

`athenous-core` holds the shared rules the connected skills follow. You do not call it yourself.

## Connect Athenous (optional)

The plugin includes the hosted Athenous connector ([mcp.athenous.io/mcp](https://mcp.athenous.io/mcp)). Sign in when Claude asks, or type `/mcp` in Claude Code. You choose one workspace and approve what Claude can do. There is no API key to paste.

Every plan can connect. Free allows 50 requests a day. Without an account, every skill still works on what you paste. Plans: [athenous.io/pricing](https://athenous.io/pricing/). App: [app.athenous.io](https://app.athenous.io).

## What it can read, save and publish

- **Reads:** posts, campaigns, connected accounts, synced results, brand voice and saved Spy research in the workspace you choose. If you allow it, inbox messages too.
- **Saves, after you approve a preview:** post drafts, edits to a draft, weekly content plans, brand voice, inbox notes, Spy analyses, watchlists, reports and briefs. Some plans can also save campaign drafts and automation rules. A rule is always saved switched off, and a person turns it on in Athenous.
- **Syncs and drafts with AI:** analytics sync refreshes metrics from the connected network. Caption tools send the brief to Athenous, which can call an AI provider.
- **Fetches:** when you ask for a page analysis, the Athenous server reads that public address.
- **Publishes one thing only:** on Agency, API and Enterprise plans, the connector has a tool that publishes a Meta campaign, which can start ad spend. It works only after a person approves that exact campaign and allows publishing in Athenous. No skill in this plugin uses it.
- **Cannot:** publish or delete a post, reply to a message, change a live budget, pay, or change who has access. A person does those in Athenous.

The skills never invent spend, ROAS, rankings or customer quotes. A missing number is reported as missing. The tool-by-tool list is in [TOOLS.md](TOOLS.md).

## Privacy

The plugin contains text instructions and the connector address. It runs no scripts and has no hooks. Workspace data is returned only after you sign in. Connecting sends the request to Athenous. Some tools then call a connected network or an AI provider. See the [privacy policy](https://athenous.io/privacy-policy/) and [terms](https://athenous.io/terms-of-service/).

## Add it to Claude

In Claude, open Plugins and search for "Athenous". In Claude Code, add the Athenous marketplace, then install the Athenous plugin.

For ChatGPT, Cursor, Gemini or a single skill, see the [install guide](https://github.com/Athenous/claude-skills/blob/development/docs/install.md). For help, write to us at [athenous.io/contact](https://athenous.io/contact/).

## License

© 2026 Athenous. The skill instructions are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): you may share and adapt them, including commercially, with attribution. See [LICENSE](LICENSE). The license does not grant access to Athenous services.
