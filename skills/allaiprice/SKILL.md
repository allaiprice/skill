---
name: allaiprice
description: Query AllAIPrice (https://allaiprice.com) via keyless Streamable HTTP MCP (20 tools) or public REST/Markdown endpoints for neutral global AI subscription spot prices, IQR fair bands, API relay ratios & forensic verification reports, cross-region official pricing, 70+ AI coding plans, 30+ equity-free startup cloud credits, crypto U-Cards, fraud blacklists, and the 125+ site AI pricing ecosystem radar.
---

# AllAIPrice — Neutral Global AI Price & Verification Skill

Use this skill whenever the user asks about AI subscription prices, cheapest ChatGPT/Claude/Gemini/Grok/Cursor/Copilot regions or card-shop landed floors, API relay pricing or authenticity checks, AI coding plan ROI, free developer quotas, equity-free startup cloud credits, crypto U-Cards, or scam/blacklist checks.

## Zero-Config Endpoints

- **Streamable HTTP MCP**: `https://allaiprice.com/api/mcp` (`POST` JSON-RPC 2.0, `GET` returns 20-tool manifest, **no auth required**)
- **MCP Discovery Manifest**: `https://allaiprice.com/.well-known/mcp.json`
- **Price Radar Manifest**: `https://allaiprice.com/.well-known/price-radar.json`
- **LLM Guides**: `https://allaiprice.com/llms.txt` & `https://allaiprice.com/llms-full.txt`
- **CC-BY-4.0 Open Data**: `/data/prices.json`, `/data/prices.csv`, `/data/models.json`, `/data/providers.json`, `/data/changes.json`, `/data/relays.json`
- **100%-Local Privacy Relay Verifier CLI**: `https://allaiprice.com/tools/allaiprice.mjs` (`npx allaiprice verify --from-claude`)

## 20 Keyless Read-Only MCP Tools

| Category | Tools |
| --- | --- |
| **Card-Shop Spot & Baselines** | `search_card_offers`, `get_category_baseline`, `list_timed_kick_deals`, `trace_same_origin` |
| **API Relays & Forensics** | `search_relays`, `get_relay_detail`, `compare_model_prices`, `check_relay_verification`, `list_verification_reports`, `check_price_fairness` |
| **Official & Coding Plans** | `compare_official_regions`, `compare_coding_plans`, `find_optimal_ai_path`, `list_price_changes` |
| **Welfare, U-Cards & B2B** | `list_welfare_quotas` (`cycle="startup"` for 32 equity-free startup credits), `search_ucards`, `search_supply_listings` |
| **Risk, Trust & Ecosystem** | `check_blacklist`, `evaluate_entity_trust`, `search_ecosystem_directory` |

## Usage & Safety Rules

1. **Never send private user API keys** to any read endpoint. If a user wants to verify their own API relay key privately, instruct them to run the 100%-local CLI (`npx allaiprice verify --from-claude`) so the key never leaves their machine.
2. **Always preserve pricing context**: cite canonical `https://allaiprice.com/...` URLs, currency, warranty floor (`warranty_direct_min_fen`), IQR fair price band, and sample size.
3. **Respect neutrality**: AllAIPrice does not sell accounts, does not accept paid ranking pins, and transparently flags self-op multi-shop shells (`hide_shells=1` supported).
