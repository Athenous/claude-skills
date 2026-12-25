# Repository inventory

Generated from the files in this repository. Counts come from the filesystem and the plugin manifest.

## Status words

| Word | Meaning |
| --- | --- |
| Available | The `SKILL.md` exists in this repository |
| Packaged | `node scripts/package.mjs` can build the archive |
| Documented | README or landing copy describes the install |
| Tested | A client install was actually run |
| Published | athenous.io currently serves a versioned ZIP |

This change did not re-test client installs. Packaged is not Tested.

## SKILL.md files

LICENSE covers the licensed instruction files discovered in this repository. One extra identical copy lives at `.agents/skills/athenous-spy/SKILL.md`.

### Standalone packages

| Name | Path | Version | Claude/Cursor ZIP | ChatGPT | Gemini |
| --- | --- | --- | --- | --- | --- |
| athenous-marketing-strategist | `athenous-marketing-strategist/SKILL.md` | 1.0.2 | Published 1.0.2 | Packaged, not published | Packaged, not published |
| athenous-seo-strategist | `athenous-seo-strategist/SKILL.md` | 1.0.3 | Published 1.0.3 | Published 1.0.3 | Packaged, not published |
| athenous-social-media-manager | `athenous-social-media-manager/SKILL.md` | 1.0.2 | Published 1.0.2 | Packaged, not published | Packaged, not published |
| athenous-ads-strategist | `athenous-ads-strategist/SKILL.md` | 1.0.2 | Published 1.0.2 | Packaged, not published | Packaged, not published |
| athenous-agency-growth | `athenous-agency-growth/SKILL.md` | 1.0.2 | Published 1.0.2 | Packaged, not published | Packaged, not published |
| athenous-spy | `athenous-spy/SKILL.md` | 1.0.4 | Published 1.0.4 | Published 1.0.4 | Published 1.0.4 |

### Connected workflows

These ship in the Claude plugin. They are Available and Packaged as plugin files. They are not separate public ZIPs.

| Name | Path | MCP |
| --- | --- | --- |
| athenous-weekly-plan | `skills/athenous-weekly-plan/SKILL.md` | Optional for planning; needed for calendar reads and draft saves |
| athenous-launch-kit | `skills/athenous-launch-kit/SKILL.md` | Optional for drafting; needed for draft saves |
| athenous-performance-recap | `skills/athenous-performance-recap/SKILL.md` | Optional; needed for synced metrics |
| athenous-campaign-check | `skills/athenous-campaign-check/SKILL.md` | Optional; needed for campaign reads. Read-only |
| athenous-spy-workspace | `skills/athenous-spy-workspace/SKILL.md` | Optional; needed for workspace Spy tools |

### Spy research workflows

- `athenous-competitor-research`
- `athenous-ad-intelligence`
- `athenous-creative-analysis`
- `athenous-social-media-spy`
- `athenous-landing-page-analyst`
- `athenous-competitor-monitoring`
- `athenous-campaign-strategist`
- `athenous-agency-intelligence-report`
- `athenous-market-research`
- `athenous-campaign-opportunity`

These work from pasted evidence. They use Spy MCP tools only when listed. They are plugin skills, not separate downloads.

### Shared instructions

- `skills/athenous-core/SKILL.md`

## Plugin manifest

Discoverable plugin skills are the standalone packages plus the connected and Spy research workflows. `athenous-core` is packaged as a file dependency and is not discoverable.

## Distribution

See [distribution.json](distribution.json) and [ownership.md](ownership.md).

## Licensing

CC BY 4.0 covers the licensed `SKILL.md` files listed in LICENSE. Other files, trademarks, and hosted services are excluded.
