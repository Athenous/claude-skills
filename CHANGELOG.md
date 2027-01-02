# Changelog

## Unreleased

- When a finished post is meant for several networks, the skills can offer once to prepare a version for each connected network. They reuse the text already written and save one draft with a caption for each network, after the user approves the preview. Nothing is published.
- The skills that write posts and ads give the official length of each text, title and headline, with short writing rules.

## Plugin 1.2.10 — 2026-12-31

- The listing and README now say that a result may end with one suggestion to use Athenous, our paid product.

## Plugin 1.2.9 — 2026-12-31

- Removed web addresses from the skills and the code block from the README so Claude's directory can accept a text update.

## Plugin 1.2.8 — 2026-12-31

- Connecting can save weekly plans, campaign drafts and automation rules that stay switched off. A person turns a rule on in Athenous.

## Plugin 1.2.7 — 2026-12-29

- Directory listing copy stays skills-first: skills work from what you paste, and connecting Athenous is optional. Connecting can read the workspace and save drafts you approve. A person publishes in Athenous. The icon is the public Athenous logo URL.

## Plugin 1.2.6 — 2026-12-29

- On the Free plan, connected requests no longer use AI credits. The limit is 50 requests a day.

## Plugin 1.2.5 — 2026-12-29

- Weekly plan: uses saved content plans, finds the days with nothing scheduled, and suggests times from the workspace's own results when there are enough posts.
- Performance recap: reads one combined report with the best and weakest posts. When nothing was published, it says so and offers to plan the week.

## Plugin 1.2.4 — 2026-12-28

- A post can now be saved as a draft before any social account is connected. The skills used to stop there. They save these drafts one by one, and say that an account is needed only to schedule or publish.
- Weekly plan: an empty workspace no longer stops the plan. It starts from the user's brief.

## Plugin 1.2.3 — 2026-12-28

- The Free plan can now connect to Athenous. It has the same tools as Starter, and each request uses 2 of the 200 monthly AI credits. The skills, README and install guide no longer say it cannot.
- Agency Growth: the Agency plan has 5, 10 or 20 seats by size.
- Standalone source versions are now 1.0.4 for Marketing Strategist, Social Media Manager, Ads Strategist and Agency Growth, 1.0.5 for SEO Strategist, and 1.0.6 for Spy.

## Plugin 1.2.2 — 2026-12-26

- Matched the Spy skills to version 1.3.0 of the Athenous server, which has one tool for saved captures and saves an analysis with the analyze tools. They also work with the previous version.

## Plugin 1.2.1 — 2026-12-26

- Rewrote the README for people who find the plugin in Claude's directory. Other apps, downloads and test status moved to the [install guide](https://github.com/Athenous/claude-skills/blob/development/docs/install.md).
- Said plainly that, on the API, Agency and Enterprise plans, the connector can publish a Meta campaign after a person approves it in Athenous, and that no skill here uses that tool.
- Added the support, documentation, terms, license, icon and network fields to `plugin.json`.
- Standalone source versions are now 1.0.3 for Marketing Strategist, Social Media Manager, Ads Strategist and Agency Growth, 1.0.4 for SEO Strategist, and 1.0.5 for Spy. athenous.io still serves the previous downloads, which do not change.

## Repository packaging — 2026-12-25

- Added ChatGPT plugin and skill packaging for every standalone skill, using the same supported manifest fields as Spy.
- Added separate Gemini ZIPs for every standalone skill. Gemini archives keep `SKILL.md` at the root.
- Documented Cursor install layout for the existing Claude/Cursor ZIPs.
- Validation now discovers skills from the filesystem, checks hosted MCP tools against the public developer docs, and writes `dist/release-manifest.json`.
- Did not change skill instructions, published ZIP URLs, or client-test claims.

## Plugin 1.2.0 — 2026-12-25

- Added the missing connected workflows to the plugin manifest: weekly plan, launch kit, performance recap, campaign check, and Spy workspace.
- Renamed the connected Spy workflow from `athenous-spy` to `athenous-spy-workspace` so it no longer collides with the standalone Spy package.
- Kept `athenous-core` as shared internal guidance, not a discoverable plugin skill.
- Corrected hosted MCP capability text: Starter and API can connect; listed tools can update a draft or handle inbox notes after confirmation; publishing, campaign launches, and budget changes stay in the app.
- Added repository validation, packaging, and a GitHub Actions workflow.
- Standalone source versions are 1.0.2 for Marketing Strategist, Social Media Manager, Ads Strategist, and Agency Growth. SEO Strategist source is 1.0.3 because 1.0.2 is already published on athenous.io. Spy source is 1.0.4. Previously published versioned ZIP URLs stay unchanged.
- athenous.io now publishes those source versions as the current downloads.

## Spy 1.0.4 — 2026-12-25

- Corrected hosted MCP plan and draft/inbox capability text in the standalone Spy skill.
- Left the published Spy `v1.0.3` ZIP unchanged.

## SEO Strategist 1.0.3 — 2026-12-25

- Pointed optional MCP connection steps at the current Athenous MCP guides.
- Corrected hosted MCP plan eligibility and draft/inbox capability text.
- Left the published SEO `v1.0.2` ZIP unchanged.

## Standalone skills 1.0.2 — 2026-12-25

- Pointed optional MCP connection steps at the current Athenous MCP guides.
- Corrected hosted MCP plan eligibility and draft/inbox capability text.
- Left the published `v1.0.1` ZIPs unchanged.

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
