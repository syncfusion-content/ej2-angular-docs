---
layout: post
title: Troubleshooting in Angular WebMCP | Syncfusion
description: Fix common problems when AI assistants use Syncfusion Angular components through WebMCP.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Troubleshooting in Angular WebMCP

This section lists common problems when AI assistants use Syncfusion® components through WebMCP, and how to fix them.

> To see why the browser lists no tools, log `onTransportUnavailable` with `WebMcp.configure`. Its `reason` names the cause. See [Where agents connect](./where-agents-connect).

## The AI assistant sees no tools

**The browser does not support WebMCP:** Use a Chromium-based browser, such as Chrome or Edge. Firefox and Safari do not support it yet.

**WebMCP is off in the browser:** Turn on **WebMCP for testing** in `chrome://flags/` and relaunch, or join the origin trial.

**The page is not secure:** Serve it over HTTPS, or use `localhost` while testing.

**The page is not origin-isolated:** Serve it with the `Origin-Agent-Cluster: ?1` response header. See [Set the Origin-Agent-Cluster header](./getting-started#set-the-origin-agent-cluster-header).

## One component's tools are missing

**Its module is not injected:** Call `WebMcp.Inject` with the component's module before `register`. Otherwise `register` returns `undefined`.

**No role has a permission:** Give the user's role at least one of the component's permissions.

**Change tools are missing:** Pass `onApprove`. Without it, tools that require approval are hidden from browser AI assistants.

**The tools are turned off:** Check `enabledTools`, `disabledTools` and `readOnly`. Remember that `enabledTools` replaces the default set.

## A tool is refused

**Permission denied:** The user's roles lack the tool's permission. Add it in `rolePermissions`, and check the roles that `context` returns.

**Field not allowed:** A browser call named an `internal` or `pii` field. Mark the field `public`, or set `allowRawDataRead: true` for `internal` fields.

**"Is its … module injected?":** The component cannot do the action. Inject the module and turn on the feature, such as `Sort` and `allowSorting: true`.

**The user refused:** `onApprove` did not return exactly `true`, or the request expired. The component was not changed.

## Values are masked or missing

**A value shows as `p***@example.com`:** The field is `pii`. This is expected.

**A field is missing:** The field is `internal`, `secret` or `excluded`, or is not listed in `fields`.

## MCP clients see no tools

**The `mcp` transport is not set up:** Add `'mcp'` to `transports`, and pass your MCP server host as `mcpHost` to `WebMcp.configure`.

## See also

* [Getting started](./getting-started)
* [Page settings and logging](./page-settings-and-logging)
