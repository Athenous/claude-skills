# Contributing

Changes to these skills should stay evidence-led. Do not add invented metrics, testimonials, customer logos, rankings, or product capabilities.

## Package rules

- The directory name, the `name` field, and the ZIP root folder must be identical.
- `name` is lowercase letters, numbers, and single hyphens. It cannot contain `claude` or `anthropic`.
- `description` is third person, at most 1024 characters, and says what the skill does and when to use it.
- `metadata.version` is the package version. Bump it in `CHANGELOG.md` when instructions change. Skills in `skills/` follow the plugin version in `.claude-plugin/plugin.json` instead.
- Athenous Spy 1.0.3 is the same `SKILL.md` for Claude, Cursor, ChatGPT, and Gemini. Keep `.agents/skills/athenous-spy/SKILL.md` identical to `athenous-spy/SKILL.md`. Keep both `agents/openai.yaml` copies identical. Do not rewrite a published versioned ZIP.
- ChatGPT web uploads a plugin archive. Keep `chatgpt/athenous-spy/plugin.json` and `chatgpt/athenous-spy/.codex-plugin/plugin.json` in sync with the Spy package version.
- Do not add scripts unless the workflow cannot be followed from `SKILL.md` alone. ChatGPT packaging files are allowed.
- Only contribute instructions you have the right to share under [CC BY 4.0](LICENSE). Identify third-party sources and preserve any required attribution.

## Checks

Check the frontmatter against the [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx). Try the workflow using a fictional brief without a connected account. Verify it asks for missing evidence and does not claim to have performed account actions.

## Pull requests

Describe the change, include a sample prompt, and explain how you checked the result. Do not include private account data, credentials, or generated ZIPs.
