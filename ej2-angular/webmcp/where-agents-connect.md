---
layout: post
title: Where agents connect in Angular WebMCP | Syncfusion
description: Expose Syncfusion Angular component tools to AI assistants in the browser, to MCP clients through your own MCP server, or to both.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Where agents connect in Angular WebMCP

An AI assistant can reach your components in two ways, called **transports**. You choose them for each component with the `transports` option of `register`. Both transports run every call through the same roles, approvals and field protection.

| Transport | Who connects | What you provide | Default |
|---|---|---|---|
| `webmcp` | AI assistants built into the browser, such as Gemini in Chrome. | Nothing. The browser connects by itself. | On |
| `mcp` | MCP clients outside the browser, such as desktop AI apps, through an MCP server that you run. | An MCP host object that connects the page to your MCP server. | Off |

**MCP** (Model Context Protocol) is an open standard that AI apps use to discover and call tools. An **MCP server** lists tools and runs them when an MCP client asks. An **MCP host** is the small object you write in the page that hands each component's tools to your MCP server.

## When to use each transport

* Use `webmcp` alone when your users talk to the AI assistant in their browser. This needs no extra setup.
* Add `mcp` when users use an AI app outside the browser, and you already run an MCP server, or plan to, that can reach the open page.
* Use both when you want to support both types of AI apps. A component can be on both transports at once.

## Step 1: Connect browser AI assistants

The `webmcp` transport is enabled by default, so `register` with no `transports` option already uses it. You can also set it explicitly.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/transport-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/transport-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/transport-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

The browser exposes the tools only when:

* WebMCP is turned on, through the origin trial or the testing flag.
* The page is secure: HTTPS, or `localhost` while testing.
* The page is served with the `Origin-Agent-Cluster: ?1` header. See [Set the Origin-Agent-Cluster header](./getting-started#set-the-origin-agent-cluster-header).

### Expose tools to other sites (optional)

By default, only your own site can use the tools. To let pages from other origins use them, list those origins in `exposedTo`:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
WebMcp.configure({
    exposedTo: ['https://partner.example.com']
});
{% endhighlight %}
{% endtabs %}

The tools stay limited to your own site until the browser is confirmed to enforce this list. Until then, `onTransportUnavailable` reports `exposedTo-unsupported`. Set `exposedTo` before the first `register` call; it cannot be changed later.

## Step 2: Connect your own MCP server (optional)

The `mcp` transport requires two settings: an **MCP host** that you pass to `configure`, and `'mcp'` in the component's `transports`.

### How it works

1. You pass your MCP host to `WebMcp.configure` with the `mcpHost` option.
2. When a component is registered with `'mcp'` in `transports`, WebMCP calls `mcpHost.registerControl(provider)` once for that component.
3. Your host reads the component's tools with `provider.getToolDeclarations()` and lists them on your MCP server.
4. When an MCP client calls a tool, your server sends the call to the page, and the host runs it with `provider.executeTool(name, args)`. The result goes back to the client.
5. When the component is destroyed or its registration is disposed, WebMCP calls the function that `registerControl` returned, and your host removes the tools from the server.

> WebMCP does not include an MCP server. The tools run inside the open page, so your MCP server needs a live connection to it, such as a WebSocket. Every call still checks roles and permissions, asks for approval through `onApprove`, and protects fields, exactly as on the `webmcp` transport.

### Write the MCP host

The host is an object with one method, `registerControl(provider)`. The following example sends the component's tools to a server over a WebSocket and runs each call it receives.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
import { McpHost, McpControlProvider, ToolResult } from '@syncfusion/ej2-angular-webmcp';

const socket: WebSocket = new WebSocket('wss://mcp.example.com/page');

const myMcpHost: McpHost = {
    registerControl: (provider: McpControlProvider): (() => void) => {
        // 1. List the component's tools on your MCP server.
        socket.send(JSON.stringify({
            type: 'add-tools',
            controlId: provider.controlId,
            tools: provider.getToolDeclarations()
        }));

        // 2. Run each tool call that the server sends for this component.
        const onMessage = (event: MessageEvent): void => {
            const message = JSON.parse(event.data);
            if (message.type !== 'call' || message.controlId !== provider.controlId) { return; }
            provider.executeTool(message.tool, message.args).then((result: ToolResult) => {
                socket.send(JSON.stringify({ type: 'result', id: message.id, result: result }));
            });
        };
        socket.addEventListener('message', onMessage);

        // 3. Return a function that removes the component from the server.
        return (): void => {
            socket.removeEventListener('message', onMessage);
            socket.send(JSON.stringify({ type: 'remove-tools', controlId: provider.controlId }));
        };
    }
};
{% endhighlight %}
{% endtabs %}

The message format between the page and your server is your choice; the example shows one possible format.

### Configure the host and register the component

Pass the host once with `configure`, before you register components. Then add `'mcp'` to `transports`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
WebMcp.configure({ mcpHost: myMcpHost });

public webMcpOptions: RegisterOptions = {
    name: 'orders',
    transports: ['webmcp', 'mcp'],
    context: () => ({ userId: currentUser.id, roles: currentUser.roles }),
    rolePermissions: { viewer: ['grid.read'] }
};
{% endhighlight %}
{% endtabs %}

To expose the component only to MCP clients and not to the browser assistant, set `transports: ['mcp']`.

### What the provider gives your host

| Member | What it is |
|---|---|
| `controlId` | The component's prefix, which is the `name` you passed to `register`, such as `orders`. |
| `controlType` | The component type, such as `grid`. |
| `getToolDeclarations()` | The tools this user may use on the `mcp` transport. Each has `name`, `description`, `inputSchema`, and optionally `outputSchema`, plus hints such as `mutability`, `requiresApproval` and `destructive` that you can map to MCP tool annotations. |
| `executeTool(name, args, options)` | Runs one tool and returns a promise of the result. The result is an MCP-style object with `content`, `isError` and, when the tool has one, `structuredContent`. Failures come back as results with `isError: true`; the promise does not reject. `options` can be an `AbortSignal` that cancels the call. |

## Step 3: Detect when a transport cannot connect

If one transport cannot expose tools, the component still works on the other. `onTransportUnavailable` reports which transport failed and why.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
WebMcp.configure({
    onTransportUnavailable: (info) => { console.warn(info.transport, info.reason); }
});
{% endhighlight %}
{% endtabs %}

| Transport | Reason | What it means | What to do |
|---|---|---|---|
| `webmcp` | `api-missing` | The browser does not support WebMCP, or it is not turned on. | Use a Chromium browser with WebMCP turned on. |
| `webmcp` | `insecure-context` | The page is not served over HTTPS. | Serve the page over HTTPS, or use `localhost` while testing. |
| `webmcp` | `origin-isolation-unmet` | The page lacks the `Origin-Agent-Cluster: ?1` header. | [Set the header](./getting-started#set-the-origin-agent-cluster-header) on your web server. |
| `webmcp` | `exposedTo-unsupported` | `exposedTo` lists other sites, but the browser's support for that could not be confirmed. The tools stay limited to your own site. | No action needed; other sites get access once the browser supports it. |
| `webmcp` | `registration-failed` | The browser rejected one tool; `info.tool` names it. | Check the browser console for details. |
| `mcp` | `host-missing` | The component has `'mcp'` in `transports`, but no `mcpHost` was passed to `configure`. | Call `configure({ mcpHost: ... })` before `register`. |

## Options

| Option | Set with | Type | Default | What it does |
|---|---|---|---|---|
| `transports` | `register` or `configure` | String array | `['webmcp']` | Where the component's tools are exposed: `'webmcp'`, `'mcp'` or both. In `configure`, it sets the default for every component. |
| `mcpHost` | `configure` | Object | None | Your MCP host, with a `registerControl(provider)` method that returns a remove function. Needed for the `mcp` transport. |
| `exposedTo` | `configure` | String array | None | Other origins that may use the tools on the `webmcp` transport. Fixed at the first `register` call. |
| `onTransportUnavailable` | `configure` | Function | None | Called with `transport`, `reason` and, for `registration-failed`, `tool`, when a transport cannot expose tools. |

## Best practices

* Keep `webmcp` on unless you have a reason to turn it off; it needs no server.
* Call `configure` with `mcpHost` and `exposedTo` once, before the first `register` call.
* Run the same `context` and `rolePermissions` on both transports, so a user gets the same tools in every AI app.
* Send `onTransportUnavailable` reports to your log, so you can see which users cannot connect and why.

## Troubleshooting

**Browser AI assistants see no tools:** Log `onTransportUnavailable`; its `reason` identifies the cause.

**MCP clients see no tools:** Check that `'mcp'` is in `transports`, that `configure` received `mcpHost` before `register`, and that your host's `registerControl` was called. A `host-missing` report means the host was not set.

**MCP clients see fewer tools than expected:** The host gets only the tools the current user may use. Check the user's roles in `context` and the permissions in `rolePermissions`. See [Roles and permissions](./roles-and-permissions).

**An MCP call waits and then fails:** The tool needs approval. The user must approve it in the page through `onApprove`. See [Approvals](./approvals).

## See also

* [Page settings and logging](./page-settings-and-logging)
* [Roles and permissions](./roles-and-permissions)
* [Approvals](./approvals)
* [API reference](./api-reference)
