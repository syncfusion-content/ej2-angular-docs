---
layout: post
title: Accumulation Chart in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Accumulation Chart through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Accumulation Chart in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Accumulation Chart through natural-language prompts. The assistant uses the Accumulation Chart's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to summarize the data, change how the chart looks, replace a series' data, or export the chart.

## Step 1: Register the Accumulation Chart

Add the Accumulation Chart to the page. Then load its tools with `AccumulationChartWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/accumulation-chart-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/accumulation-chart-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/accumulation-chart-cs1" %}

> The preview shows the Accumulation Chart. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Accumulation Chart provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the AccumulationChart (pie, doughnut, funnel, pyramid) settings and a summary of each series. | Yes |
| `getPoints` | Returns the AccumulationChart points of one series as records, with the percentage of each point. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getLegend` | Returns the AccumulationChart legend settings and its item count. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `updateSeries` | Updates AccumulationChart series settings: type, radius, innerRadius (doughnut), angles, explode, grouping, labels and palettes. | Yes |
| `explodePoint` | Explodes one AccumulationChart slice, or resets the explosion when pointIndex is left out. | Yes |
| `updateCenterLabel` | Sets the plain-text centre label of an AccumulationChart doughnut. | Yes |
| `updateAnnotation` | Sets the plain-text content of an existing AccumulationChart annotation. | Yes |
| `updateTitle` | Sets the plain-text AccumulationChart title and subtitle. | Yes |
| `selectPoints` | Selects AccumulationChart slices, given as series and point indexes. | Yes |
| `clearSelection` | Clears the AccumulationChart selection. | Yes |

### Data editing tools

These tools change the Accumulation Chart's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `updateDataSource` | Replaces the points of one AccumulationChart series, after approval. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `export` | Exports the AccumulationChart as an image, PDF or data file for the user, after approval. | Yes |
| `print` | Prints the AccumulationChart, after approval. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Accumulation Chart permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `accumulationchart.chart.export` | Export, copy or print the chart. | `export`, `print` |
| `accumulationchart.chart.read` | Read the chart. | `getInfo`, `getLegend` |
| `accumulationchart.data.update` | Change the data. | `updateDataSource` |
| `accumulationchart.points.read` | Read the points. | `getPoints` |
| `accumulationchart.selection.update` | Change the selection. | `selectPoints`, `clearSelection` |
| `accumulationchart.series.update` | Change the series. | `updateSeries`, `explodePoint` |
| `accumulationchart.view.update` | Change the view. | `updateCenterLabel`, `updateAnnotation`, `updateTitle` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the AccumulationChart (pie, doughnut, funnel, pyramid) settings and a summary of each series.
* `updateSeries`: Updates AccumulationChart series settings: type, radius, innerRadius (doughnut), angles, explode, grouping, labels and palettes.
* `updateDataSource`: Replaces the points of one AccumulationChart series, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Accumulation Chart tools appear:** Call `WebMcp.Inject(AccumulationChartWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Accumulation Chart feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Chart](./chart)
* [Stock Chart](./stock-chart)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
