---
layout: post
title: Approvals in Angular WebMCP | Syncfusion
description: Ask the user before an AI assistant changes or exports data in Syncfusion Angular components through WebMCP.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Approvals in Angular WebMCP

An approval is a check where the user confirms a change before it runs. When an AI assistant tries to change or export data, WebMCP calls your `onApprove` function with what will change, and runs the tool only if the user agrees.

## When to use it

* Users can change data, such as editing, adding or deleting records.
* Users can export, copy or print data.
* You want the user to see exactly what the AI assistant is about to do.

> Tools that need approval are hidden from browser AI assistants when you do not pass `onApprove`. Pass it whenever users may change data.

## Step 1: Ask the user before a change

Pass `onApprove` when you register the component. Return `true` to run the tool, or `false` to cancel it. Only exactly `true` approves; any other value cancels.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/approvals-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/approvals-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/approvals-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

Ask the AI assistant: **"Change the freight of order 10248 to 40."** A confirmation appears. Choose **OK** and the cell changes; choose **Cancel** and nothing changes.

## Step 2: Show the user what will change

`onApprove` receives a request object. Use it to show a clear dialog, not only the tool name. It can return a promise.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    onApprove: (request) => {
        // Show your own dialog, and resolve with true (go ahead) or false (cancel).
        return showConfirmDialog({
            title: 'Allow the assistant to ' + request.tool + '?',
            message: request.affectedCount + ' item(s) will change.',
            details: request.changes
        });
    }
};
{% endhighlight %}
{% endtabs %}

The request has the following properties.

| Property | What it holds |
|---|---|
| `approvalId` | The id of this request. |
| `tool` | The tool, such as `setCellValue`. |
| `controlId`, `controlType` | Which component the change is for. |
| `transport` | Where the call came from: `webmcp` (the browser) or `mcp` (your MCP server). |
| `affectedCount` | How many items change. |
| `changes` | The changes, with protected fields masked. |
| `expiresAt` | When the request expires. |

If the user cancels, or the request expires, the tool does nothing and the AI assistant is told the user refused. If a change fails part-way, WebMCP undoes it, so the component is not left half-changed.

## Step 3: Choose which changes require approval

Each component page shows which tools ask the user. Read tools and tools that only change the view do not ask. Most change tools and every export tool ask. You can make more tools ask.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    requireApproval: ['sortByColumn'],
    bulkApprovalThreshold: 5,
    requireApprovalWhenUnfocused: 'all-writes'
};
{% endhighlight %}
{% endtabs %}

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `onApprove` | Function | None | Shows the request to the user. Only a result of exactly `true` approves. |
| `requireApproval` | String array | None | More tools that must ask the user, even if they normally do not. |
| `approvalTtlMs` | Number | `120000` | How long a request waits for the user, in milliseconds. From 10000 (10 seconds) to 120000 (2 minutes). |
| `bulkApprovalThreshold` | Number | `10` | A change that affects more items than this always asks. Can be lowered, not raised above 10. |
| `requireApprovalWhenUnfocused` | String | `'destructive'` | Which changes ask when the user is not working in the component: `'destructive'`, `'consequential'`, `'all-writes'` or `'off'`. |

## Best practices

* Always pass `onApprove` when users may change data.
* Show the user `affectedCount` and `changes`, not only the tool name.
* Keep the default bulk threshold, so large changes always ask.

## Troubleshooting

**Change tools do not appear:** Pass `onApprove`. Without it, tools that ask are hidden from browser AI assistants.

**The change did not run although the user agreed:** Check that `onApprove` returns exactly `true`, and answers before the request expires.

## See also

* [Roles and permissions](./roles-and-permissions)
* [Protect data fields](./protect-data-fields)
