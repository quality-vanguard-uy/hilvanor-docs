# Hilvanor — End-to-End AI SDLC & PR Security MCP Server

[![Website](https://img.shields.io/badge/Website-hilvanor.qualityvanguard.dev-f59e0b)](https://hilvanor.qualityvanguard.dev/?lang=en)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26-10b981)](https://mcp.qualityvanguard.dev/health)
[![No AI API Key](https://img.shields.io/badge/IDE%20Mode-No%20External%20API%20Key-10b981)](https://hilvanor.qualityvanguard.dev/?lang=en#uso)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20ES%20%7C%20PT%2B-3b82f6)](https://hilvanor.qualityvanguard.dev/?lang=en#uso)

**Hilvanor** (by [Quality Vanguard](https://qualityvanguard.dev/)) is a hosted **Remote MCP Server** that orchestrates the **full AI software engineering lifecycle (SDLC)** — from business analysis, architecture, Jira/Linear/GitHub/Azure planning, backend/frontend development, QA automation, and release/deploy strategy to read-only Pull Request security audits — directly inside **VS Code, Cursor, Windsurf, Claude Code, Antigravity (`agy`), Gemini CLI, and OpenAI Codex**.

- **Remote MCP Endpoint (Streamable HTTP):** `https://mcp.qualityvanguard.dev/mcp`
- **No external AI API key required (Hybrid Host-LLM Mode):** Connect with just your `X-QV-License-Key` — Hilvanor runs deterministic security guards server-side and executes specialist reviewer workflows directly on your existing IDE subscription (`$0` extra AI API cost).
- **Optional BYOK for CI/CD:** Pass `X-LLM-Key` (Gemini, Anthropic, or OpenAI) to run the 3 read-only auditors in parallel server-side (e.g. GitHub Actions + SARIF 2.1.0). Keys and diffs are processed statelessly in memory and **never stored or logged**.
- **Free 3-Day Trial (no credit card) & Plans:** [hilvanor.qualityvanguard.dev/?lang=en#planes](https://hilvanor.qualityvanguard.dev/?lang=en#planes)

### 30-Second Demo: Requirement → Checkpoint Plan → Tested Code (`hv_analizar` → `hv_planificar` → `hv_materializar`)

<p align="center">
  <a href="https://hilvanor.qualityvanguard.dev/assets/hilvanor-video1-req-to-code.webm" target="_blank" rel="noopener noreferrer">
    <img src="./assets/hv-demo-req-to-code-poster.png" alt="Watch 30s Demo: Hilvanor MCP turning an ambiguous requirement into tested code" width="760" />
  </a>
  <br />
  <a href="https://hilvanor.qualityvanguard.dev/assets/hilvanor-video1-req-to-code.webm"><strong>▶ Watch 30-second HD demo (WebM · 1280×720)</strong></a>
</p>

<p align="center">
  <img src="./assets/hv-pr-check-verdict.png" alt="Hilvanor hv_pr_check real read-only PR audit verdict" width="540" />
</p>

---

## Quick Setup (60 seconds · No AI API Key Needed)

### VS Code / GitHub Copilot (`.vscode/mcp.json`)
```json
{
  "servers": {
    "hilvanor": {
      "type": "http",
      "url": "https://mcp.qualityvanguard.dev/mcp",
      "headers": {
        "X-QV-License-Key": "<YOUR_QV_LICENSE_KEY>",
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
  --header "X-HV-Lang: en"
```

> **Optional BYOK (for headless CI/CD):** Add `"X-LLM-Provider": "gemini"` (or `"anthropic"` / `"openai"`) and `"X-LLM-Key": "<YOUR_API_KEY>"` to `headers`.

---

## 15 Included MCP Tools

| Tool | Purpose |
|---|---|
| `hv_cuenta` | Check license status, daily/monthly usage, switch language (`en`/`es`/`pt`...), generate direct Polar.sh upgrade checkout (`upgradePlan`), and open the billing/cancellation portal (**0 quota, no API key required**). |
| `hv_contexto` | Company & repo onboarding: smart codebase scanning (auto-scales to parallel subagents on large repos) or ingestion from `.md` / public URL (with anti-SSRF protection). |
| `hv_conectar_repos` | Repository onboarding: access checks (`read` \| `write-local` \| `write+pr`), branch naming conventions, or 3 Git-standard names + visibility + license for new repos. |
| `hv_proponer_arquitectura` | Software Architect: detects existing vs greenfield repos and proposes 3 ranked options + `#4` custom (stack, DB, patterns, folder structure). |
| `hv_proponer_qa` | QA Architect: proposes 3 ranked options + `#4` custom for Unit, API, E2E UI frameworks, folder layout, and POM/DRY patterns. |
| `hv_proponer_deploy` | DevOps Architect: detects existing vs greenfield infra, optionally inspects pre-release diffs (env vars, DB migrations), outputs runnable smoke checks, code vs data rollback plan, and CI/CD with manual approval gates (never auto-deploys). |
| `hv_proponer_skills` | Agent Skills Architect: proposes creating/improving `.agents/skills/*/SKILL.md` from official docs. |
| `hv_triage` | Read-only bug/test failure diagnosis (`bug_producto`, `test_fragil`, `ambiente_datos`, `regresion_contrato`). |
| `hv_analizar` | Business Analyst + read-only Reviewer: turns ambiguous requirements into testable acceptance criteria without inventing assumptions. |
| `hv_responder_negocio` | Business-rules PO agent: answers open analysis questions strictly from company docs. |
| `hv_planificar` | Generates checkpoint-based implementation plans + Criticality & Testing Matrix. |
| `hv_materializar` | Runs the senior developer agent to implement a checkpoint/task following contracts, DRY patterns, and real tests. |
| `hv_auditar_checkpoint` | Runs 3 parallel read-only auditors (`auditor-tests`, `revisor-checkpoint`, `revisor-seguridad`) + deterministic hardcoded-secret scanner (auto-filters lockfiles) + SARIF 2.1.0. |
| `hv_pr_check` | Audits any full Pull Request diff without requiring `plan.json` (auto-filters lockfiles), outputting Markdown table + SARIF 2.1.0. |
| `hv_entrega_pr` | Generates ready-to-publish PR description & business report: Expected vs Observed table, checkpoint changelog, and `git revert` rollback plan. |

---

## Automated PR Audits in GitHub Actions (CodeRabbit-style)

Copy [`examples/hilvanor-pr-check.yml`](./examples/hilvanor-pr-check.yml) into `.github/workflows/hilvanor-pr-check.yml` in any repository to automatically audit every Pull Request via Hilvanor Remote MCP, comment the 3-auditor verdict table, and upload **SARIF 2.1.0** to GitHub Code Scanning.

---

## Legal & Support
- **Website & Pricing:** https://hilvanor.qualityvanguard.dev/?lang=en
- **Terms of Service:** https://hilvanor.qualityvanguard.dev/terms.html
- **Privacy Policy:** https://hilvanor.qualityvanguard.dev/privacy.html
- **Refund Policy (14 days):** https://hilvanor.qualityvanguard.dev/refund.html
- **Support:** `soporte@qualityvanguard.dev`
