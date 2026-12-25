# Release procedure

Do not publish a GitHub release or replace athenous.io ZIPs without explicit approval.

## Version policy

| Artifact | Version source | Current source version |
| --- | --- | --- |
| Marketing Strategist, Social Media Manager, Ads Strategist, Agency Growth | `metadata.version` in each `SKILL.md` | 1.0.2 |
| SEO Strategist | `athenous-seo-strategist/SKILL.md` | 1.0.3 |
| Athenous Spy standalone package | `athenous-spy/SKILL.md` and ChatGPT plugin manifests | 1.0.4 |
| Plugin and `skills/*` workflows | `.claude-plugin/plugin.json` | 1.2.0 |

Connected workflow versions follow the plugin version. A connected-skill instruction change bumps the plugin version.

Standalone package versions move independently. A published versioned ZIP URL never changes. A new standalone instruction change gets a new patch version and a new versioned download after the landing site publishes it.

## What stays immutable

These published URLs remain immutable:

- `https://athenous.io/claude-skills/downloads/v1.0.1/` for the five original skills
- `https://athenous.io/claude-skills/downloads/v1.0.2/` for Marketing Strategist, Social Media Manager, Ads Strategist, and Agency Growth
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-seo-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-spy.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy.zip`

Do not rewrite those files in this repository. This repo does not store the published ZIP binaries.

## Build packages

```bash
node scripts/package.mjs
```

That writes `dist/`:

- Claude/Cursor ZIP: `<name>.zip` containing `<name>/SKILL.md`
- Spy Gemini ZIP: `athenous-spy-gemini.zip` with `SKILL.md` at the root
- Spy ChatGPT skill ZIP: `athenous-spy-chatgpt-skill.zip`
- Spy ChatGPT plugin ZIP: `athenous-spy-chatgpt.zip`

`dist/` is generated. It is not a release.

## Checks before a release

1. `node scripts/validate.mjs`
2. `node --test scripts/*.test.mjs`
3. Confirm `CHANGELOG.md` names the versions being released
4. Confirm LICENSE still lists every covered `SKILL.md`
5. After approval, publish landing ZIPs, then update README download links if the current published versions change

## Compatibility

Do not claim a client was tested unless that install was actually run. Packaging a ZIP is not a client test.
