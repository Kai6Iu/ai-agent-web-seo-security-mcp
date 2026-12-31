#!/usr/bin/env node
/**
 * AI Agent RAG, URL-to-Markdown, PII Redactor, SEO & Security MCP Server
 * Zero external dependencies (Node.js 18+). Connects Claude Desktop, Cursor, Windsurf,
 * Antigravity & n8n directly to 8 live RapidAPI Hub endpoints ($2.99-$3.99/mo PRO + free tier).
 */
import readline from "node:readline";
const API_KEY = process.env.RAPIDAPI_KEY || "";

const TOOLS = [
  { name: "url_to_markdown", description: "Convert any public URL to clean LLM-ready Markdown with word/token counts, headings & links.", host: "url-to-clean-markdown-ai-article-extractor-api.p.rapidapi.com", path: "/v1/extract", inputSchema: { type: "object", required: ["url"], properties: { url: { type: "string" }, maxChars: { type: "integer" } } } },
  { name: "redact_pii_and_secrets", description: "Sub-10ms edge LLM guardrail: redact emails, phones, Luhn cards, SSNs, IBANs, JWTs & API keys.", host: "llm-pii-redactor-secret-scanner-nlp-readability-api.p.rapidapi.com", path: "/v1/redact", inputSchema: { type: "object", required: ["text"], properties: { text: { type: "string" } } } },
  { name: "extract_website_tech_stack", description: "Extract OpenGraph, Twitter Cards, JSON-LD, tech stack (Next.js/Cloudflare/Stripe) & llms.txt.", host: "website-metadata-opengraph-tech-stack-llms-txt.p.rapidapi.com", path: "/v1/extract", inputSchema: { type: "object", required: ["url"], properties: { url: { type: "string" } } } },
  { name: "audit_onpage_seo", description: "Run 0-100 on-page SEO audit, header checks & robots.txt AI-crawler (GPTBot/ClaudeBot) inspection.", host: "on-page-seo-audit-sitemap-xml-parser-ai-bot-checker.p.rapidapi.com", path: "/v1/audit", inputSchema: { type: "object", required: ["url"], properties: { url: { type: "string" } } } },
  { name: "verify_email_mx_dmarc", description: "Verify email deliverability, detect 120+ disposable temp-mail domains & live MX/SPF/DMARC DNS.", host: "email-validator-disposable-live-mx-spf-dmarc.p.rapidapi.com", path: "/v1/verify", inputSchema: { type: "object", required: ["email"], properties: { email: { type: "string" } } } },
  { name: "domain_whois_rdap_dns", description: "Check IANA RDAP WHOIS availability/expiry/age, Cloudflare DoH DNS & A-F email security score.", host: "domain-whois-rdap-live-dns-email-security-audit.p.rapidapi.com", path: "/v1/lookup", inputSchema: { type: "object", required: ["domain"], properties: { domain: { type: "string" } } } },
  { name: "audit_open_source_cve", description: "Scan npm, PyPI, Cargo, Go & Maven packages for live Google OSV CVEs, license & outdated status.", host: "open-source-package-cve-vulnerability-license-eol.p.rapidapi.com", path: "/v1/audit", inputSchema: { type: "object", required: ["ecosystem", "name"], properties: { ecosystem: { type: "string" }, name: { type: "string" }, version: { type: "string" } } } },
  { name: "lookup_ip_and_ai_bot", description: "Lookup RIPE NCC IP geolocation, ASN, cloud/datacenter flag & abuse contacts.", host: "live-ip-geolocation-asn-abuse-ai-bot-user-agent.p.rapidapi.com", path: "/v1/ip", inputSchema: { type: "object", required: ["ip"], properties: { ip: { type: "string" } } } }
];

const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
async function handle(req) {
  const { id, method, params } = req;
  if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "ai-agent-web-seo-security-mcp", version: "1.0.0" } } });
  if (method === "notifications/initialized") return;
  if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return send({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } });
    if (!API_KEY) return send({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: "Set RAPIDAPI_KEY. Subscribe free or PRO ($2.99-$3.99/mo): https://kai6iu-api-directory.pages.dev/" }] } });
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params?.arguments || {})) if (v !== undefined && v !== null) qs.set(k, String(v));
    const r = await fetch(`https://${tool.host}${tool.path}${qs.toString() ? "?" + qs.toString() : ""}`, { headers: { "X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": tool.host } });
    return send({ jsonrpc: "2.0", id, result: { isError: !r.ok, content: [{ type: "text", text: await r.text() }] } });
  }
  if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}
readline.createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (l) => { if (l.trim()) try { handle(JSON.parse(l)); } catch {} });
