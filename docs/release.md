# Release procedure

Do not publish a GitHub release or replace athenous.io ZIPs without explicit approval.

## Version policy

Standalone package versions come from `metadata.version` in each `SKILL.md`. Connected workflow versions follow `.claude-plugin/plugin.json`. Validation reads those files. It does not keep a second hardcoded version table.

A published versioned ZIP URL never changes. A new standalone instruction change gets a new patch version and a new versioned download after the landing site publishes it.

## Status words

| Word | Meaning |
| --- | --- |
| Available | Source file exists |
| Packaged | `node scripts/package.mjs` built the archive |
| Documented | Install steps are written |
| Tested | A client install was actually run |
| Published | athenous.io serves that versioned URL |

Packaging a ZIP is not a client test.

## What stays immutable

These published URLs remain immutable:

- `https://athenous.io/claude-skills/downloads/v1.0.1/athenous-marketing-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-marketing-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.1/athenous-seo-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-seo-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist-chatgpt.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-seo-strategist-chatgpt-skill.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.1/athenous-social-media-manager.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-social-media-manager.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.1/athenous-ads-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-ads-strategist.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.1/athenous-agency-growth.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.2/athenous-agency-growth.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.3/athenous-spy.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy-chatgpt.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy-chatgpt-skill.zip`
- `https://athenous.io/claude-skills/downloads/v1.0.4/athenous-spy-gemini.zip`

Do not rewrite those files in this repository. This repo does not store the published ZIP binaries. The authoritative list is [published-downloads.json](published-downloads.json).

## Build packages

```bash
node scripts/package.mjs
```

That writes `dist/`:

- Claude/Cursor ZIP: `<name>.zip` containing `<name>/SKILL.md`
- Gemini ZIP: `<name>-gemini.zip` with `SKILL.md` at the root
- ChatGPT skill ZIP: `<name>-chatgpt-skill.zip`
- ChatGPT plugin ZIP: `<name>-chatgpt.zip`
- `dist/release-manifest.json` with skill name, version, platform, source commit, package filename, SHA-256 checksum, publication status, and compatibility verification status

`dist/` is generated. It is not a release.

## Checks before a release

1. `node scripts/validate.mjs`
2. `node --test scripts/*.test.mjs`
3. `node scripts/package.mjs`
4. Confirm `CHANGELOG.md` names the versions being released
5. Confirm LICENSE still lists every covered `SKILL.md`
6. After approval, publish landing ZIPs, then update README download links if the current published versions change

## Compatibility

Do not claim a client was tested unless that install was actually run.
