# Design: MCP server for Assemble agents

Status: proposed · Author: platform team · Reviewers: architecture review

## Goal

Let AI agents (Claude, Codex, in-house agents) work the assembly line: list work, claim items, hand in artifacts, record inspections and post messages. Ship it in the next minor release; customers run Assemble themselves behind their own identity provider (Keycloak, Entra ID, Okta, Authentik).

## Overview

A new `mcp` service in the same binary exposes `/mcp` (Streamable HTTP). Tools call the board service.

```
agent ──HTTP──► mcp service ──► board service ──► MySQL
                     │
                     └──► accounts service (key and session lookup)
```

## Authentication

1. Agents authenticate in one of two ways:
   - **OAuth.** The agent's client gets an access token from the customer's identity provider and sends it as `Authorization: Bearer`. The mcp service does not validate the token itself; it forwards the same token to the board service on every call, and the board service forwards it to accounts, which calls the provider's userinfo endpoint. This keeps all token logic in one place.
   - **API key.** Any API key a user created in Settings works. Keys have no scopes; a key can do everything its owner can do in the dashboard, including managing stations and creating more keys.
2. After the first authenticated request the server returns an `Mcp-Session-Id`. Later requests that carry a known session id are treated as authenticated, so agents don't need to resend credentials and we save a userinfo call per request. Session ids are sequential integers so they are easy to find in logs.
3. Most teams share one API key between all their agents ("team-agents") so admins have fewer keys to manage.
4. OAuth redirect URIs registered for the Assemble client accept any `https://*.` host so customers' agent platforms can use their own callback domains.

## Tools

| Tool | What it does |
|---|---|
| `list_work` | Items waiting at any station, with their full conversation and artifacts |
| `claim_work` | Claim an item by id |
| `submit_artifact` | Hand in a new artifact version (Markdown or HTML, any size) |
| `submit_inspection` | Record an inspection |
| `post_message` | Post to an item's conversation |
| `update_station` | Change a station's instructions, so agents can improve the line themselves |
| `run_command` | Run a shell command in the gateway container, for agents that need to check the build |

Tool descriptions are loaded at startup from each station's configuration, so teams can tailor what agents are told per station.

## Rendering

Artifacts and messages handed in by agents are shown in the dashboard as HTML, so agents can produce rich reports with tables, images and links.

## Transport and network

- The mcp listener binds to `0.0.0.0:8084`. We don't check the `Origin` header; agents are not browsers.
- Responses include the full item, including all previous artifact versions, so agents have context.

## Operations

- Requests are logged in full (headers and body) at info level for debugging.
- No limits on request size or number of calls per key yet; we will add them if someone abuses it.

## Rollout

Enabled by default in the next minor release for all installations.
