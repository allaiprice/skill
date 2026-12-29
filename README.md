# AllAIPrice Skill, MCP & Open Catalog Standard

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MCP 20 Tools](https://img.shields.io/badge/MCP-20%20Keyless%20Tools-10b981.svg)](https://allaiprice.com/.well-known/mcp.json)
[![Schema bigejia.v1](https://img.shields.io/badge/Schema-bigejia.v1-2563eb.svg)](schemas/bigejia.v1.schema.json)

Official Agent Skill (`SKILL.md`), keyless 20-tool **Streamable HTTP MCP** configuration + zero-dependency stdio bridge, and the open **`bigejia.v1`** merchant catalog schema for [AllAIPrice](https://allaiprice.com).

> AllAIPrice 官方 AI Agent Skill、零认证 20 工具 MCP 接入套件，以及独立卡网商家接入中立比价的 **`bigejia.v1`** 开放清单规范。

---

## 1. Install as an Agent Skill (Claude Code / Cursor / Codex / Antigravity)

```bash
npx skills add allaiprice/skill
```

Or point any Agent directly to the live skill & discovery manifests:
- `https://allaiprice.com/SKILL.md`
- `https://allaiprice.com/.well-known/mcp.json`
- `https://allaiprice.com/.well-known/price-radar.json`
- `https://allaiprice.com/llms.txt`

---

## 2. Connect the Keyless 20-Tool MCP Server

### Streamable HTTP (Antigravity / Cursor / Claude Code / OpenClaw)

```json
{
  "mcpServers": {
    "allaiprice": {
      "type": "streamable-http",
      "url": "https://allaiprice.com/api/mcp"
    }
  }
}
```

### Codex (`~/.codex/config.toml`)

```toml
[mcp_servers.allaiprice]
url = "https://allaiprice.com/api/mcp"
```

### Stdio Bridge (for stdio-only MCP clients such as older Claude Desktop)

```json
{
  "mcpServers": {
    "allaiprice": {
      "command": "npx",
      "args": ["-y", "@allaiprice/mcp"]
    }
  }
}
```

---

## 3. Merchant Open Feed Standard (`bigejia.v1`)

Independent AI account & subscription stores can publish a lightweight `/bigejia.json` file conforming to [`schemas/bigejia.v1.schema.json`](schemas/bigejia.v1.schema.json) for instant, zero-commission, neutral indexing on AllAIPrice:

```bash
# Validate locally or against your live URL
node scripts/validate-bigejia.mjs schemas/bigejia.v1.example.json
node scripts/validate-bigejia.mjs https://your-shop.example/bigejia.json
```

Submit your validated URL at [allaiprice.com/zh/submit](https://allaiprice.com/zh/submit) (or `/en/submit`).

---

## Related Open-Source Repositories

- [`allaiprice/cli`](https://github.com/allaiprice/cli) — Zero-dependency CLI & 100%-local zero-trust relay verifier
- [`allaiprice/open-data`](https://github.com/allaiprice/open-data) — Daily CC-BY-4.0 AI pricing & startup credits snapshots
- [`allaiprice/extension`](https://github.com/allaiprice/extension) — Browser extension & GreasyFork userscript

## License

[MIT](LICENSE) © 2026 AllAIPrice Contributors
