# YAML to JSON Converter MCP Server

A deterministic formatting and conversion Model Context Protocol (MCP) server that enables autonomous agents to flawlessly translate complex configurations between YAML and JSON syntax, completely bypassing LLM formatting hallucinations.

[![Deploy on Vinkius Cloud](https://img.shields.io/badge/Deploy%20on-Vinkius%20Cloud-blue?style=for-the-badge)](https://vinkius.com/mcp/yaml-json-converter)

## The White-Space Hallucination Problem

When AI agents manage infrastructure code (like Kubernetes manifests, Docker Compose files, or GitHub Actions), they frequently struggle with YAML's strict, whitespace-sensitive syntax. An LLM attempting to convert a deeply nested 2,000-line JSON response into YAML will inevitably drop an indentation level, corrupting the entire deployment file.

### The Deterministic Parser
The **YAML-JSON Converter MCP** solves this by leveraging an industry-standard, strict AST (Abstract Syntax Tree) parser. Instead of prompting the AI to manually rewrite the format—which burns massive token context and invites syntax errors—the agent simply passes the raw string to this server. The output is a mathematically perfect translation, ready for deployment.

---

## Agentic Tools

* `convert_yaml_to_json`
  * **Function**: Safely parses complex YAML structures and outputs strict, minified, or pretty-printed JSON.
  * **Use Case**: Allowing an agent to read an existing `docker-compose.yml` file, convert it to JSON, modify the dictionary natively, and convert it back.

* `convert_json_to_yaml`
  * **Function**: Translates JSON objects back into cleanly formatted, highly readable YAML.

## Edge Deployment via Vinkius Cloud

Attach this server to your infrastructure agents instantly without maintaining parser libraries.

👉 **[Access the YAML/JSON Converter MCP on Vinkius](https://vinkius.com/mcp/yaml-json-converter)**

Hosted on Vinkius Cloud in secure V8 isolates, this server guarantees sub-millisecond conversion speeds and absolute memory safety for sensitive configuration files.

## Source & Installation

Constructed using [MCP Fusion](https://www.npmjs.com/package/@mcpfusion/core) for reliable, strictly typed execution.

```bash
npm install
npm run dev
```
