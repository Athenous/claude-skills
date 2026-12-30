# Athenous MCP tool disclosure

This matrix is generated from the hosted server registration at `https://mcp.athenous.io/mcp`. A session lists only the tools its plan, role, scopes and consent allow. Hosted OAuth does not offer the local API-key tools that publish or delete posts, import or export campaigns, or change campaign status.

| Tool | Class | Read-only | Data created or modified | Destination | Confirmation | Plans | Consent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `whoami` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_workspaces` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_connectors` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_ad_accounts` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_ad_account_details` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `list_facebook_pages` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `get_campaign_creation_options` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `list_posts` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_post` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `schedule_post` | write-draft | no | Post draft | Athenous workspace | Yes, confirmation token | free, starter, pro, agency, api, enterprise | Standard grant |
| `sync_post_analytics` | write-sync | no | Refreshed post metrics | Athenous, then the connected social network | No extra Athenous confirmation token | free, starter, pro, agency, api, enterprise | Standard grant |
| `post_analytics_summary` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `automation_analytics_summary` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_campaigns` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `get_campaign` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `create_campaign` | write-draft | no | Campaign draft; nothing is sent to Meta yet | Athenous workspace | Yes, confirmation token | agency, api, enterprise | Standard grant |
| `create_ad_set` | write-draft | no | Ad set draft | Athenous workspace | Yes, confirmation token | agency, api, enterprise | Standard grant |
| `create_ad` | write-draft | no | Ad draft and creative | Athenous workspace | Yes, confirmation token | agency, api, enterprise | Standard grant |
| `get_campaign_publications` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `list_campaign_bulk_jobs` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `get_campaign_bulk_job` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `validate_campaign_plan` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `request_campaign_approval` | write-approval | no | Approval request and review link; nothing is published | Athenous workspace | User should agree first; no MCP confirmation token | agency, api, enterprise | Standard grant |
| `get_campaign_approval` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `publish_campaign` | send-publish | no | Live Meta campaign; can start ad spend | Meta Ads, through Athenous, after a person approved and allowed publishing | Yes: a person must approve and allow publishing in Athenous; call only when the user asks. No MCP confirmation token | agency, api, enterprise | Standard grant |
| `sync_campaign_analytics` | write-sync | no | Refreshed campaign metrics | Athenous, then the connected ad network | No extra Athenous confirmation token | pro, agency, api, enterprise | Standard grant |
| `get_campaign_platform_recommendations` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `get_brand_voice` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `save_brand_voice` | write-modify | no | Brand voice profile | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `generate_captions` | send-generate | no | Caption suggestions; Lab may keep history | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Standard grant |
| `generate_seo_metadata` | send-generate | no | SEO suggestions only | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Extra consent |
| `generate_content_calendar` | send-generate | no | Calendar suggestions only | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Extra consent |
| `generate_marketing_copy` | send-generate | no | Copy suggestions only | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Extra consent |
| `repurpose_content` | send-generate | no | Adapted copy suggestions only | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Extra consent |
| `suggest_hashtags` | send-generate | no | Hashtag suggestions only | Athenous Lab and an AI provider | No extra Athenous confirmation token | pro, agency, api, enterprise | Extra consent |
| `list_inbox` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Extra consent |
| `get_inbox_item` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Extra consent |
| `get_inbox_history` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Extra consent |
| `inbox_stats` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Extra consent |
| `update_post_draft` | write-modify | no | Draft title and body | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Extra consent |
| `update_inbox_item` | write-modify | no | Inbox read or archive state | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Extra consent |
| `save_inbox_note` | write-modify | no | Private inbox note | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Extra consent |
| `list_automations` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_automation` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_workspace_settings` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_workspace_team` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_best_posting_times` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_post_usage` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_post_notes` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_recent_activity` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `check_connections` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `find_content_gaps` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `find_underperforming_posts` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_performance_report` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `list_ad_sets` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `list_ads` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `get_ad_results` | read | yes | Nothing | Athenous workspace read | No | pro, agency, api, enterprise | Standard grant |
| `update_campaign_draft` | write-modify | no | Unpublished campaign name, description or dates | Athenous workspace | Yes, confirmation token | agency, api, enterprise | Standard grant |
| `list_content_plans` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `get_content_plan` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `save_content_plan` | write-draft | no | Weekly content plan | Athenous workspace | Yes, confirmation token | free, starter, pro, agency, api, enterprise | Standard grant |
| `create_automation` | write-draft | no | Automation rule, saved switched off | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `update_automation` | write-modify | no | Off automation rule | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `check_budget_protection` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_list_analyses` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_get_analysis` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_analyze_url` | send-fetch | no | Page analysis; optional saved analysis | The public URL, then Athenous; save only after confirmation | Fetch: no. Save: yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `spy_analyze_landing_page` | send-fetch | no | Landing-page analysis; optional saved analysis | The public URL, then Athenous; save only after confirmation | Fetch: no. Save: yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `spy_list_watchlists` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_get_watchlist_activity` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_create_watchlist` | write-draft | no | Spy watchlist | Athenous workspace; optional public URL fetch | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `spy_list_competitors` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_get_competitor` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_review_capture` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_compare_competitors` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_list_adapters` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_compare_analyses` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_list_reports` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_create_report` | write-draft | no | Private Spy report | Athenous workspace | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `spy_list_campaign_briefs` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
| `spy_generate_campaign_brief` | write-draft | no | Spy campaign brief | Athenous workspace; generation may use Athenous Lab | Yes, confirmation token | pro, agency, api, enterprise | Standard grant |
| `prepare_social_strategy` | write-draft | no | Calendar proposal; confirmed drafts only after approval | Athenous workspace; captions may go to Athenous Lab and an AI provider | Yes, confirmation token to save drafts | free, starter, pro, agency, api, enterprise | Standard grant |
| `mcp_setup_hint` | read | yes | Nothing | Athenous workspace read | No | free, starter, pro, agency, api, enterprise | Standard grant |
