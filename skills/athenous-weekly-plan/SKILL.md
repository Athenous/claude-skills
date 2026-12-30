---
name: athenous-weekly-plan
description: "Plans a week of organic social posts around what is already in the Athenous calendar: finds the gaps, drafts posts to fill them, and saves approved ones as drafts. Use when the user asks what to post this week, what is already scheduled, or to fill or plan their content calendar. Does not publish."
compatibility: "Works from a brief or pasted evidence. Athenous MCP is optional and is used only when this session lists the needed tools."
metadata:
  author: Athenous
  version: "1.2.6"
---

# Weekly content plan

Follow `../athenous-core/SKILL.md` for accounts, previews and saving.

## Steps

1. **Set the week.** Dates, timezone, networks, and any launch, theme or link to include. Ask at most two questions.
2. **Read the calendar.** Use `list_connectors`, then `list_posts` for draft, scheduled and published posts. Follow the cursor until the week is covered. If `list_content_plans` is listed, check for a saved plan the user means, and read it with `get_content_plan`: use its topics instead of inventing new ones. Without a connection, ask the user to paste what is planned. If the workspace is connected but empty, do not stop there: plan the week from the user's brief.
3. **Show the gaps.** One table: day, network, existing post or "gap". If `find_content_gaps` is listed, it returns the days with no scheduled post and the connected networks with none. It counts scheduled posts only, in UTC days, so add the drafts yourself. An empty day is a gap only if the cadence calls for a post. Use the cadence the user states. If there is none, infer it from recent posts and label it as an assumption.
4. **Draft for the gaps.** Read `get_brand_voice` first. Vary the angle across the week: an insight, proof, behind the scenes, a product tip, a question. Write each network its own version. Do not repeat a topic already in the calendar.
5. **Choose times.** If `get_best_posting_times` is listed, call it once for each network in the plan, with the user's UTC offset. When its source is "none", say there are too few posts to tell, and label any time you suggest as an assumption.
6. **Present the plan.** Date, time with timezone, network and account, full text, asset needed, angle.
7. **Save what the user approves**, in batches of up to 10 for connected accounts, or one by one without an account. Flag rows that still need an image or video. If the user wants the week as a plan and not as posts, and `save_content_plan` is listed, offer it instead: it saves one topic for each day, Monday to Sunday, in the Planner, and creates no posts.
8. **Close** with the draft IDs, what was not saved, and one line: review and schedule them at https://app.athenous.io/post. For a saved plan, give the link the tool returns, or https://app.athenous.io/planner.

## Quality bar

- A clear first line, one idea, and at most one call to action per post.
- Spread posts across the week. Explain a suggested time only with evidence from the user's own results.
- If the calendar is already full, say so instead of adding posts.

## Example

"Plan next week for LinkedIn and Instagram around our product update on Wednesday."
Read the calendar, show the gaps, draft four to six posts anchored on Wednesday, ask which to save, then preview that batch.
