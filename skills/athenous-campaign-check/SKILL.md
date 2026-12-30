---
name: athenous-campaign-check
description: "Reviews paid campaigns in Athenous and flags pacing, performance and setup problems with the evidence for each. Use when the user asks to check, audit or review their ad campaigns, how their ads are doing, or where the budget is going. Recommends changes and does not make them."
compatibility: "Works from a brief or pasted evidence. Athenous MCP is optional and is used only when this session lists the needed tools."
metadata:
  author: Athenous
  version: "1.2.6"
---

# Campaign check

Follow `../athenous-core/SKILL.md` for access and evidence. This skill is read-only. Changes are made by a person in the Athenous app or the ad platform.

## Steps

1. **Set the scope.** Platform, campaigns and period. With many campaigns, start with active ones that have the highest spend.
2. **Read.** Use `list_campaigns`, then `get_campaign` for the ones in scope. `get_campaign` has status and schedule, not spend or budget. If `get_campaign_publications` is listed, use it for each published campaign's last-synced spend, clicks, conversions and currency, and check `last_synced_at` and any `metrics_error`. To find which ad set or ad is behind a result, use `list_ad_sets`, `list_ads` and `get_ad_results` when they are listed. No rows means no published results, not zero. Use `get_campaign_platform_recommendations` for published Meta or Google campaigns, and label those as the platform's advice. If `sync_campaign_analytics` is listed and the numbers look old, offer to refresh them. Without spend from a tool, ask for the budget and an export; never estimate spend.
3. **Check each campaign.**
   - **Pacing:** spend against budget and the days elapsed. Show the calculation.
   - **Performance:** cost per result against this account's other campaigns with the same objective.
   - **Budget rule:** if `check_budget_protection` is listed, say whether a rule watches spend. A rule that pauses a campaign in Athenous does not stop the ads on the ad network.
   - **Setup:** missing end date, overlapping audiences or duplicates, unclear names, no conversion goal.
   - **Message:** whether the ad matches current organic posts.
4. **Report.**
   - **Status** in one or two sentences.
   - **Table:** campaign, status, spend and budget, key metric, flag (OK, watch, act).
   - **Findings:** most costly first, each with its evidence.
   - **Recommended changes:** the campaign, the field, the current value, the proposed value, and what would show it worked.
5. **Hand over.** Tell the user which changes to make in the app. Do not claim any were made.

## Limits

- Say when a campaign is too new or too small to judge.
- Keep currencies and attribution windows separate. Do not add them together.
- Label any outside benchmark as a rule of thumb, not a fact about this account.
