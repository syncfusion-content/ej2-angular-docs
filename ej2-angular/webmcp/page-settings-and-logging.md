---
layout: post
title: Page settings and logging in Angular WebMCP | Syncfusion
description: Set options once for every Syncfusion component on the page and log every AI assistant tool call through WebMCP.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Page settings and logging in Angular WebMCP

Page settings are options you set once for the whole page with `WebMcp.configure`. Every component you register afterwards uses them, so you do not repeat the same signed-in user, roles and approval dialog for each component. The same method also enables you to log every tool call the AI assistant makes.

## When to use it

* The page has more than one component that uses WebMCP.
* You need a record of what the AI assistant did, and for which user.
* You want to know when WebMCP cannot expose tools in the user's browser.

## Step 1: Set shared options once

Call `WebMcp.configure` before you register any component. Options you also pass to `register` override these for that component.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
WebMcp.configure({
    context: () => ({ userId: currentUser.id, roles: currentUser.roles }),
    rolePermissions: { Reader: ['grid.data.read', 'grid.view.update'] },
    onApprove: (request) => showConfirmDialog(request),
    onTransportUnavailable: (info) => { console.warn(info.transport, info.reason); }
});
{% endhighlight %}
{% endtabs %}

## Step 2: Log every tool call

`onAudit` receives an event for every tool call, with the tool, the user and the outcome. Events never contain argument values or data, so they are safe to store.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
WebMcp.configure({
    onAudit: (event) => {
        // event has tool, outcome, userId, controlId, transport and timestamp.
        sendToYourLog(event);
    }
});
{% endhighlight %}
{% endtabs %}

Each event has one of these outcomes:

| Outcome | Meaning |
|---|---|
| `success` | The tool ran. |
| `denied` | The call was not allowed, such as a missing permission or a refused approval. The event's `errorCode` says which. |
| `rejected` | The call could not be accepted, such as invalid arguments. |
| `failed` | The tool ran, but the component reported an error. |
| `cancelled` | The call was stopped before it finished. |
| `pending-approval` | The call is waiting for the user to approve. |

## Step 3: Detect when tools are not exposed

`onTransportUnavailable` is called when a transport cannot expose tools. It receives `transport` and `reason`:

| Reason | What it means |
|---|---|
| `insecure-context` | The page is not served over HTTPS (or `localhost`). |
| `origin-isolation-unmet` | The page is not served with the `Origin-Agent-Cluster: ?1` header. See [Set the Origin-Agent-Cluster header](./getting-started#set-the-origin-agent-cluster-header). |
| `api-missing` | The browser does not support WebMCP, or it is not turned on. |
| `exposedTo-unsupported` | Tools were exposed to other sites, but the browser's support for that could not be checked. |
| `registration-failed` | The browser rejected a tool; `info.tool` names it. |
| `host-missing` | The `mcp` transport has no `mcpHost` set in `configure`. |

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `onAudit` | Function | None | Receives an event for every tool call. |
| `onTransportUnavailable` | Function | None | Called when tools cannot be exposed, with the reason. |
| `limits` | Object | Built-in limits | Page-wide limits, such as `rateCalls` (default 20 calls) per `rateWindowMs` (default 10 seconds) and `resultItems` (default and maximum 100). |
| `sessionIdleMs` | Number | `900000` (15 minutes) | Ends the page session after this long without activity. Can be lowered, not raised. |
| `sessionMaxMs` | Number | `28800000` (8 hours) | Ends the page session this long after it started. Can be lowered, not raised. |

Shared options such as `context`, `rolePermissions` and `onApprove` work the same as in `register`. See the [API reference](./api-reference).

## Best practices

* Call `configure` once, before the first `register`.
* Send `onAudit` events to your server log, so you can review AI assistant activity later.
* Log `onTransportUnavailable`, so you know when users cannot use the AI assistant.

## See also

* [Signed-in user](./signed-in-user)
* [Roles and permissions](./roles-and-permissions)
* [API reference](./api-reference)
