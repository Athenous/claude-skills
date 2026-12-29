---
name: athenous-performance-recap
description: "Turns synced Athenous post and campaign metrics into a short recap: what changed, what worked, what did not, and what to do next. Use when the user asks how their posts or campaigns performed, for a weekly or monthly recap, or for a client update."
compatibility: "Works from a brief or pasted evidence. Athenous MCP is optional and is used only when this session lists the needed tools."
metadata:
  author: Athenous
  version: "1.2.5"
---

# Performance recap

Follow `../athenous-core/SKILL.md` for access and evidence. This skill saves no posts and changes no campaign.

## Steps

1. **Set the scope.** Period (default: the last 7 days), networks, and whether to include paid campaigns. State the default you used.
2. **Read.** If `get_performance_report` is listed, start with it: one call returns totals, results by network, the best and weakest posts, automation runs and, on some plans, recent campaigns. Its campaign numbers cover each campaign's whole life, not the period. If it is not listed, use `post_analytics_summary`.
   Both cover a window ending today, up to 90 days. Neither has a separate previous period. For a comparison, use posts with their own metrics or a recap the user pastes. Otherwise leave the comparison out and say why.
3. **Refresh only when it matters.** If `sync_post_analytics` is listed, sync the specific posts under discussion. If it is not listed, say how old the numbers may be.
4. **Analyze.** For weak posts, use the report's own list, or `find_underperforming_posts` when only that is listed. If its `complete` is false, not every post was compared: say so, or ask for fewer days. Rank by the metric that fits the goal: impressions for awareness, interactions for resonance, clicks for traffic. Look for patterns by format, topic and network.
5. **Write the recap.**
   - **Headline:** the main story in one or two sentences.
   - **Scorecard:** metric and value, with the change only when you have both periods.
   - **Best and weakest posts:** up to three each, with a likely reason marked as a hypothesis.
   - **Next actions:** three at most, specific enough to do this week.
6. **Offer one next step**, such as drafting a post that repeats the strongest pattern, or planning next week with the weekly plan skill.

## Limits

- If nothing was published in the period, say so in one sentence and offer to plan the week. Do not show a table of zeros.
- A few posts give hints, not conclusions. Say so.
- Posts from the last day or two are still collecting results.
- Do not add up reach across networks as if it were unique people.
- Add spend together only within one currency.
- Leave a missing metric blank. Do not estimate it.
