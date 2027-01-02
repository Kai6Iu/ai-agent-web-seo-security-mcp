# AI Agent RAG, URL-to-Markdown, PII Redactor, SEO & Security MCP Server

Zero-dependency Node.js 18+ **MCP Server** equipping Claude Desktop, Cursor, Windsurf, Antigravity, LangChain & n8n agents with **8 production live-data web, safety & security tools** on Cloudflare Global Edge:

| Tool | Capability | RapidAPI Hub (Free + `$2.99–$3.99/mo` PRO) |
| :--- | :--- | :--- |
| `url_to_markdown` | Clean LLM-ready Markdown + tokens + batch | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/url-to-clean-markdown-ai-article-extractor-api) |
| `redact_pii_and_secrets` | Sub-10ms PII & OpenAI/AWS/GitHub/Stripe key redaction | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/llm-pii-redactor-secret-scanner-nlp-readability-api) |
| `extract_website_tech_stack` | OpenGraph, JSON-LD, tech stack & `llms.txt` | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/website-metadata-opengraph-tech-stack-llms-txt) |
| `audit_onpage_seo` | 0–100 SEO audit + `robots.txt` AI bots + Sitemap XML | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/on-page-seo-audit-sitemap-xml-parser-ai-bot-checker) |
| `verify_email_mx_dmarc` | Disposable email detector + live Cloudflare DoH MX/SPF/DMARC | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/email-validator-disposable-live-mx-spf-dmarc) |
| `domain_whois_rdap_dns` | IANA RDAP expiry/age + DoH DNS + A–F email security grade | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/domain-whois-rdap-live-dns-email-security-audit) |
| `audit_open_source_cve` | Live Google OSV CVE vulnerabilities + npm/PyPI + EOL | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/open-source-package-cve-vulnerability-license-eol) |
| `lookup_ip_and_ai_bot` | RIPE NCC IP geolocation, ASN, cloud flag & GPTBot/ClaudeBot UA | [Subscribe on RapidAPI](https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ip-geolocation-asn-abuse-ai-bot-user-agent) |

Full 20-API Directory: https://kai6iu-api-directory.pages.dev/

## Claude Desktop / Cursor / Antigravity Config

```json
{
  "mcpServers": {
    "ai-agent-web-seo-security": {
      "command": "node",
      "args": ["/path/to/ai-agent-web-seo-security-mcp/index.mjs"],
      "env": {
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## License

MIT License.

## Remote Streamable HTTP MCP (Zero Install — Free Trial + `X-RapidAPI-Key` PRO)

- **Free Demo**: **6 free live tool calls/day per IP per server** (catalog `list_all_20_b2b_apis` is always free).
- **Unlimited Production PRO ($2.99–$3.99/mo)**: Subscribe on [RapidAPI Hub](https://rapidapi.com/JackyLiu-boRo32sc0/api/url-to-clean-markdown-ai-article-extractor-api) and pass header `X-RapidAPI-Key: YOUR_KEY` (or `Authorization: Bearer YOUR_KEY`).
- **All 8 Official MCP Servers**: https://kai6iu.github.io/mcp-servers/

```json
{
  "mcpServers": {
    "kai6iu-dir-websec": {
      "url": "https://kai6iu-api-directory.pages.dev/mcp/web-security",
      "headers": {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## Verified on Glama & MCP Inspector

[![ai-agent-web-seo-security-mcp MCP connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/ai-agent-web-seo-security-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Kai6Iu/ai-agent-web-seo-security-mcp)

Try this server directly on [Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/ai-agent-web-seo-security-mcp) to:
- browse all available tools and check the live quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)
- **Glama Server Listing**: [View on Glama](https://glama.ai/mcp/servers/Kai6Iu/ai-agent-web-seo-security-mcp)
