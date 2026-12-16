---
layout: post
title: Chart in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Chart through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Chart in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Chart through natural-language prompts. The assistant uses the Chart's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read series, axes, indicators and strip lines, show or hide series, zoom, change titles, add or remove series, update data, or export the chart.

## Step 1: Register the Chart

Add the Chart to the page. Then load its tools with `ChartWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/chart-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/chart-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/chart-cs1" %}

> The preview shows the Chart. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Chart provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the Chart configuration and a summary of each series. | Yes |
| `getAxes` | Returns the Chart axes: primary x, primary y and secondary axes. | Yes |
| `getIndicators` | Returns the technical indicators configured on the Chart. | Yes |
| `getStriplines` | Returns the Chart striplines of one axis, or of every axis. | Yes |
| `getAnnotations` | Returns the Chart annotations. | Yes |
| `getLegend` | Returns the Chart legend settings and one legend item per series. | Yes |
| `getSeriesData` | Returns the data records of one Chart series. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getPoint` | Returns the data record of one Chart point. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `setSeriesVisibility` | Shows or hides a Chart series. | Yes |
| `setZoom` | Zooms a Chart axis: x or y, or a named axis. | Yes |
| `resetZoom` | Resets the zoom of one Chart axis, or of every axis. | Yes |
| `updateTitle` | Sets the Chart title and, optionally, its subtitle. | Yes |
| `updateSeries` | Changes how a Chart series looks (type, name, colour, width, opacity, axes). | Yes |
| `showTooltip` | Shows the Chart tooltip at a point or a position. | No |
| `hideTooltip` | Hides the Chart tooltip. | No |
| `selectPoints` | Selects Chart points by series and point index. | Yes |
| `clearSelection` | Clears the Chart selection. | Yes |
| `addAxis` | Adds secondary Chart axes. | Yes |
| `updateAxis` | Changes simple properties of a Chart axis (title, range, interval, position, labels, visibility). | Yes |
| `removeAxis` | Removes a secondary Chart axis by name or index. | Yes |
| `addAnnotation` | Adds annotations (HTML content at a position) to the Chart. | Yes |
| `updateAnnotation` | Sets the content of a Chart annotation. | Yes |
| `removeAnnotation` | Removes a Chart annotation. | Yes |

### Data editing tools

These tools change the Chart's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addSeries` | Adds a series with its records to the Chart. | Yes | Yes |
| `removeSeries` | Removes a series from the Chart. | Yes | Yes |
| `clearSeries` | Removes every series from the Chart. | Yes | Yes |
| `updateDataSource` | Replaces the records of a Chart series. | Yes | Yes |
| `appendData` | Appends records to a Chart series, keeping at most maxPoints. | Yes | Yes |
| `updatePoint` | Sets fields of one record of a Chart series. | Yes | Yes |
| `removePoints` | Removes count records of a Chart series from startIndex. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `export` | Downloads the Chart as a PNG, JPEG, SVG, PDF, XLSX or CSV file. | Yes |
| `print` | Prints the Chart. | Yes |

## Enable additional tools

The following tools are disabled by default: `showTooltip`, `hideTooltip`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Chart should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Chart permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `chart.annotations.update` | Change the annotations. | `addAnnotation`, `updateAnnotation`, `removeAnnotation` |
| `chart.axes.update` | Change the axes. | `addAxis`, `updateAxis`, `removeAxis` |
| `chart.config.read` | Read the config. | `getInfo`, `getAxes`, `getIndicators`, `getStriplines`, `getAnnotations`, `getLegend` |
| `chart.data.delete` | Delete data. | `removePoints` |
| `chart.data.export` | Export, copy or print the data. | `export`, `print` |
| `chart.data.read` | Read the data. | `getSeriesData`, `getPoint` |
| `chart.data.update` | Change the data. | `updateDataSource`, `appendData`, `updatePoint` |
| `chart.selection.update` | Change the selection. | `selectPoints`, `clearSelection` |
| `chart.series.delete` | Delete series. | `removeSeries`, `clearSeries` |
| `chart.series.update` | Change the series. | `updateSeries`, `addSeries` |
| `chart.view.update` | Change the view. | `setSeriesVisibility`, `setZoom`, `resetZoom`, `updateTitle`, `showTooltip`, `hideTooltip` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the Chart configuration and a summary of each series.
* `setSeriesVisibility`: Shows or hides a Chart series.
* `addSeries`: Adds a series with its records to the Chart.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Chart tools appear:** Call `WebMcp.Inject(ChartWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Chart feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Block Editor](./block-editor)
* [Accumulation Chart](./accumulation-chart)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
