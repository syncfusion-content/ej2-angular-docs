---
layout: post
title: Sankey Chart in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Sankey Chart through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Sankey Chart in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Sankey Chart through natural-language prompts. The assistant uses the Sankey Chart's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read nodes and links, add or remove nodes, or add and update links.

## Step 1: Register the Sankey Chart

Add the Sankey Chart to the page. Then load its tools with `SankeyWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/sankey-chart-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/sankey-chart-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/sankey-chart-cs1" %}

> The preview shows the Sankey Chart. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Sankey Chart provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the Sankey chart settings and its node and link counts. | Yes |
| `getNodes` | Returns the Sankey chart nodes (id, label, color, offset). Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getLinks` | Returns the Sankey chart links (sourceId, targetId, value), optionally only those touching one node. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### Data editing tools

These tools change the Sankey Chart's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addNodes` | Adds nodes with unique ids to the Sankey chart. | Yes | Yes |
| `removeNode` | Removes a Sankey chart node and, unless removeLinks is false, every link attached to it. | Yes | Yes |
| `addLinks` | Adds links between existing Sankey chart nodes. | Yes | Yes |
| `updateLink` | Updates the value of an existing Sankey chart link. | Yes | Yes |
| `removeLink` | Removes the Sankey chart link between two nodes. | Yes | Yes |
| `updateData` | Replaces all Sankey chart nodes and links. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Sankey Chart permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `sankey.data.replace` | Replace the data. | `updateData` |
| `sankey.info.read` | Read the info. | `getInfo` |
| `sankey.links.create` | Add links. | `addLinks` |
| `sankey.links.delete` | Delete links. | `removeLink` |
| `sankey.links.read` | Read the links. | `getLinks` |
| `sankey.links.update` | Change the links. | `updateLink` |
| `sankey.nodes.create` | Add nodes. | `addNodes` |
| `sankey.nodes.delete` | Delete nodes. | `removeNode` |
| `sankey.nodes.read` | Read the nodes. | `getNodes` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the Sankey chart settings and its node and link counts.
* `addNodes`: Adds nodes with unique ids to the Sankey chart.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Sankey Chart tools appear:** Call `WebMcp.Inject(SankeyWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Sankey Chart feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Range Selector](./range-selector)
* [Maps](./maps)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
