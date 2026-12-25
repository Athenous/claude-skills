# Contributing

Changes to these skills should stay evidence-led. Do not add invented metrics, testimonials, customer logos, rankings, or product capabilities.

## Package rules

- The directory name, the `name` field, and the ZIP root folder must be identical.
- `name` is lowercase letters, numbers, and single hyphens. It cannot contain `claude` or `anthropic`.
- `description` is third person, at most 1024 characters, and says what the skill does and when to use it.
- `metadata.version` is the package version. Bump it in `CHANGELOG.md` when instructions change. Skills in `skills/` follow the plugin version in `.claude-plugin/plugin.json` instead.
- Standalone Athenous Spy is `athenous-spy`. The connected workspace workflow is `athenous-spy-workspace`. Do not give both files the same `name`.
- Keep `.agents/skills/athenous-spy/SKILL.md` identical to `athenous-spy/SKILL.md`. Keep both `agents/openai.yaml` copies identical. Do not rewrite a published versioned ZIP.
- ChatGPT web uploads a plugin archive. Keep `chatgpt/<name>/plugin.json` and `chatgpt/<name>/.codex-plugin/plugin.json` in sync with that standalone skill version. Do not add unsupported plugin manifest fields.
- Keep Gemini packaging separate: `<name>-gemini.zip` contains `SKILL.md` at the archive root.
- Do not list `athenous-core` in the plugin `skills` array. Other connected skills read it as shared guidance.
- Do not add scripts unless the workflow cannot be followed from `SKILL.md` alone. ChatGPT packaging files, validation scripts, and packaging scripts are allowed.
- Only contribute instructions you have the right to share under [CC BY 4.0](LICENSE). Identify third-party sources and preserve any required attribution.

## Checks

```bash
node scripts/validate.mjs
node --test scripts/*.test.mjs
node scripts/package.mjs
```

Check the frontmatter against the [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx). Try the workflow using a fictional brief without a connected account. Verify it asks for missing evidence and does not claim to have performed account actions.

## Pull requests

Describe the change, include a sample prompt, and explain how you checked the result. Do not include private account data, credentials, or generated ZIPs.
