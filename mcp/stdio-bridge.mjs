#!/usr/bin/env node
/**
 * AllAIPrice Zero-Dependency Stdio-to-Streamable-HTTP MCP Bridge
 * Bridges newline-delimited JSON-RPC 2.0 stdin/stdout to https://allaiprice.com/api/mcp
 * Requires Node.js 18+ (built-in fetch, zero npm dependencies).
 */
import readline from "node:readline";

const ENDPOINT = process.env.ALLAIPRICE_MCP_URL || "https://allaiprice.com/api/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "allaiprice-mcp-stdio-bridge/1.0",
      },
      body: trimmed,
      signal: AbortSignal.timeout(15000),
    });
    if (res.status === 204) return;
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    let id = null;
    try {
      id = JSON.parse(trimmed).id ?? null;
    } catch {
      // ignore
    }
    if (id !== null) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id,
          error: { code: -32000, message: `Upstream MCP bridge error: ${err?.message || err}` },
        }) + "\n"
      );
    }
  }
});
