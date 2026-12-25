# Ownership and synchronization

## Canonical source

`https://github.com/Athenous/claude-skills` is the source of truth for:

- the six standalone featured skills
- the Claude plugin `athenous@athenous`
- connected workspace workflows under `skills/`
- ChatGPT, Cursor, and Gemini packaging files for those standalone skills

Do not treat a landing ZIP, a nested vendor copy, or a client cache as the source of instruction text.

## Other collections

| Collection | Repository | Role |
| --- | --- | --- |
| Featured Claude skills | `Athenous/claude-skills` | Six standalone packages plus the Claude plugin workflows |
| 50-skill marketing library | `Athenous/athenous-marketing-skills` | Separate catalogue. Skill names do not use the `athenous-` prefix |
| Prompt catalogue | athenous.io `/skills/` | 48 copy-and-paste prompts. Not installable skills |

Topical overlap exists. `athenous-seo-strategist` and library `seo-strategist` both plan SEO. They are different files, different names, and different install routes. Do not copy one over the other. Do not rename or delete a skill in this repository to collapse that overlap.

## Canonical content versus packaging

| Kind | Canonical file | Packaging |
| --- | --- | --- |
| Standalone skill instructions | `<name>/SKILL.md` | Claude/Cursor ZIP, ChatGPT plugin ZIP, ChatGPT skill ZIP, Gemini ZIP |
| Connected workflow instructions | `skills/<name>/SKILL.md` | Claude plugin only |
| Shared rules | `skills/athenous-core/SKILL.md` | Included in the plugin files, not discoverable |
| Client discovery copy | `.agents/skills/athenous-spy/SKILL.md` | Identical copy of standalone Spy |

Packaging files (`plugin.json`, `agents/openai.yaml`, ZIP layout) do not change the skill instructions.

## Synchronization rules

1. Edit `SKILL.md` in this repository first.
2. Keep the directory name, `name`, and ZIP root folder identical.
3. Keep `.agents/skills/athenous-spy/SKILL.md` identical to `athenous-spy/SKILL.md`.
4. Bump a standalone `metadata.version` when that skill's instructions change. Do not reuse a published version number.
5. Bump the plugin version when a `skills/*` instruction changes.
6. After approval, publish new versioned ZIPs on athenous.io. Never overwrite an existing versioned URL.
7. Update README published links only after the new URLs are live.
8. Do not sync this repository from `athenous-marketing-skills`, and do not publish library skills from this repository.

## Landing site

athenous.io `/claude-skills/` publishes downloads for the featured skills. `/claude-skills/library/` publishes the 50-skill library. Those pages are distribution, not the instruction source.
