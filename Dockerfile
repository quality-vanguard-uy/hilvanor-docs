# Lightweight stdio-to-HTTP bridge for Glama MCP introspection.
# Proxies MCP JSON-RPC requests to the hosted Hilvanor Remote MCP endpoint.
FROM node:22-alpine

RUN npm install -g mcp-remote@latest --no-audit --no-fund

ENTRYPOINT ["mcp-remote", "https://mcp.qualityvanguard.dev/mcp", "--transport", "http-only"]
