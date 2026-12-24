# Hilvanor — Checkpoint-Driven QA Governance & PR Security MCP Server

[![Website](https://img.shields.io/badge/Website-hilvanor.qualityvanguard.dev-f59e0b)](https://hilvanor.qualityvanguard.dev/)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26-10b981)](https://mcp.qualityvanguard.dev/health)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20ES%20%7C%20PT%2B-3b82f6)](https://hilvanor.qualityvanguard.dev/#uso)

**Hilvanor** (by [Quality Vanguard](https://qualityvanguard.dev/)) is a hosted **Remote MCP Server** that brings engineering discipline, automated QA governance, and read-only Pull Request security auditing directly into **VS Code, Cursor, Windsurf, Claude Code, Antigravity (`agy`), Gemini CLI, and OpenAI Codex**.

- **Remote MCP Endpoint (Streamable HTTP):** `https://mcp.qualityvanguard.dev/mcp`
- **Free 3-Day Trial (no credit card) & Plans:** [hilvanor.qualityvanguard.dev/#planes](https://hilvanor.qualityvanguard.dev/#planes)
- **BYOK (Bring Your Own Key):** Use your own Gemini, Anthropic (Claude), or OpenAI API key. Keys and source diffs are processed statelessly in memory and **never stored or logged**.

---

## Quick Setup

### VS Code / GitHub Copilot (`.vscode/mcp.json`)
```json
{
  "servers": {
    "hilvanor": {
      "type": "http",
      "url": "https://mcp.qualityvanguard.dev/mcp",
      "headers": {
        "X-QV-License-Key": "<YOUR_QV_LICENSE_KEY>",
        "X-LLM-Provider": "gemini",
        "X-LLM-Key": "<YOUR_GEMINI_CLAUDE_OR_OPENAI_API_KEY>",
        "X-HV-Lang": "en"
      }
    }
  }
}
```

### Antigravity (`agy`) / Cursor / Windsurf (`mcp_config.json` / `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "hilvanor": {
      "url": "https://mcp.qualityvanguard.dev/mcp",
      "headers": {
        "X-QV-License-Key": "<YOUR_QV_LICENSE_KEY>",
        "X-LLM-Provider": "gemini",
        "X-LLM-Key": "<YOUR_API_KEY>",
        "X-HV-Lang": "en"
      }
    }
  }
}
```

### Claude Code (Terminal — 1 command)
```bash
claude mcp add --transport http hilvanor https://mcp.qualityvanguard.dev/mcp \
  --header "X-QV-License-Key: <YOUR_QV_LICENSE_KEY>" \
  --header "X-LLM-Provider: gemini" \
  --header "X-LLM-Key: <YOUR_API_KEY>" \
  --header "X-HV-Lang: en"
```

---

## 13 Included MCP Tools

| Tool | Purpose |
|---|---|
| `hv_cuenta` | Check license status, daily/monthly usage, switch language (`en`/`es`/`pt`...), and open the billing/cancellation portal (**0 quota, no API key required**). |
| `hv_contexto` | Company onboarding interview from description, `.md`, or public URL (with anti-SSRF protection). |
| `hv_conectar_repos` | Repository onboarding: access checks, branch naming conventions, or 3 Git-standard names + visibility + license for new repos. |
| `hv_proponer_arquitectura` | Software Architect: detects existing vs greenfield repos and proposes 3 ranked options + `#4` custom (stack, DB, patterns, folder structure). |
| `hv_proponer_qa` | QA Architect: proposes 3 ranked options + `#4` custom for Unit, API, E2E UI frameworks, folder layout, and POM/DRY patterns. |
| `hv_proponer_deploy` | DevOps Architect: proposes hosting, CI/CD with manual approval gates, rollback, and Pre-Deploy Readiness checklist (never auto-deploys). |
| `hv_proponer_skills` | Agent Skills Architect: proposes creating/improving `.agents/skills/*/SKILL.md` from official docs. |
| `hv_triage` | Read-only bug/test failure diagnosis (`bug_producto`, `test_fragil`, `ambiente_datos`, `regresion_contrato`). |
| `hv_analizar` | Business Analyst + read-only Reviewer: turns ambiguous requirements into testable acceptance criteria without inventing assumptions. |
| `hv_responder_negocio` | Business-rules PO agent: answers open analysis questions strictly from company docs. |
| `hv_planificar` | Generates checkpoint-based implementation plans + Criticality & Testing Matrix. |
| `hv_auditar_checkpoint` | Runs 3 parallel read-only auditors (`auditor-tests`, `revisor-checkpoint`, `revisor-seguridad`) + deterministic hardcoded-secret scanner + SARIF 2.1.0. |
| `hv_pr_check` | Audits any full Pull Request diff without requiring `plan.json`, outputting Markdown table + SARIF 2.1.0. |

---

## Legal & Support
- **Website & Pricing:** https://hilvanor.qualityvanguard.dev/
- **Terms of Service:** https://hilvanor.qualityvanguard.dev/terms.html
- **Privacy Policy:** https://hilvanor.qualityvanguard.dev/privacy.html
- **Refund Policy (14 days):** https://hilvanor.qualityvanguard.dev/refund.html
- **Support:** `soporte@qualityvanguard.dev`
