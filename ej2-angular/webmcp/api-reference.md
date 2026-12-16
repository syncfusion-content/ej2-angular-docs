---
layout: post
title: API reference in Angular WebMCP | Syncfusion
description: The methods and options of the Syncfusion WebMCP package for Angular components, with links to the page that explains each one.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# API reference in Angular WebMCP

This page lists the directive, methods and options of the Angular WebMCP package, `@syncfusion/ej2-angular-webmcp`. Each option links to the page that explains it with an example.

### Directive

| Input | What it does |
|---|---|
| `[ejsWebMcp]` | The Syncfusion component to connect, usually a template reference such as `#grid`. Import `EjsWebMcpDirective`, or `WebMcpModule` with NgModules. |
| `[webMcpOptions]` | The registration options (`name` is required). Changing them registers the component again. The component is removed when it is destroyed. |

### Methods

| Method | What it does |
|---|---|
| `WebMcp.Inject(...modules)` | Loads the tools of each component type. Call it once per type, before the component renders. |
| `WebMcp.configure(options)` | Sets page-wide options and defaults for every component. |
| `WebMcp.register(component, options)` | Connects one component. Returns a handle with `dispose()`, or `undefined` when no module fits the component. |
| `WebMcp.setContext(context)` | Updates the signed-in user for the whole page. |
| `WebMcp.disable()`, `WebMcp.enable()` | Pauses and resumes every AI assistant on the page. |
| `WebMcp.isReady(component)` | Returns whether the component is ready to register. |

### Options of register

| Option | What it does | Read more |
|---|---|---|
| `name` | Required. The component's name for AI assistants, unique on the page. | [Getting started](./getting-started) |
| `transports` | Where the tools are exposed. | [Where agents connect](./where-agents-connect) |
| `context` | Returns the signed-in user. | [Signed-in user](./signed-in-user) |
| `rolePermissions`, `permissions`, `deniedPermissions`, `extraPermissions` | Which permissions each user has. | [Roles and permissions](./roles-and-permissions) |
| `authorize`, `onToolCall`, `callbackTimeoutMs` | Your own checks before a tool runs. | [Roles and permissions](./roles-and-permissions) |
| `publicTools`, `allowPublicMutations` | Tools that may run without a signed-in user. | [Roles and permissions](./roles-and-permissions) |
| `onApprove`, `requireApproval`, `approvalTtlMs`, `bulkApprovalThreshold`, `requireApprovalWhenUnfocused` | When and how the user approves. | [Approvals](./approvals) |
| `fields`, `allowRawDataRead`, `revealPii`, `detectPii` | What data the AI assistant sees. | [Protect data fields](./protect-data-fields) |
| `enabledTools`, `disabledTools`, `readOnly` | Which tools are exposed. | [Turn tools on or off](./turn-tools-on-or-off) |

### Options of configure only

| Option | What it does |
|---|---|
| `mcpHost` | Your MCP server host, for the `mcp` transport. |
| `onTransportUnavailable` | Called when a transport cannot expose tools. |
| `onAudit` | Receives an event for every tool call. |
| `limits` | Page-wide limits on tool calls. |
| `detection`, `detectionOptions`, `onSecurityAlert` | Optional detection of suspicious requests. |
| `sessionIdleMs`, `sessionMaxMs` | How long a page session can stay idle, and how long it can last. |
| `exposedTo`, `verifyExposedTo` | Expose tools to other sites, and check the browser can enforce it. |
| `discovery` | Lets the browser find tools only when needed. Needs `WebMcp.Inject(DiscoveryWebMcp)`. |
| `bulkJobs` | Turns on Data Grid bulk changes by condition. Needs `WebMcp.Inject(BulkJobsWebMcp)`. |

Set `discovery` and `bulkJobs` before the first `register`.

## See also

* [Getting started](./getting-started)
* [Page settings and logging](./page-settings-and-logging)
