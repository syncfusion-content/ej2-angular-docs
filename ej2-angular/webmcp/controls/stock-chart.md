---
layout: post
title: Stock Chart in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Stock Chart through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Stock Chart in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Stock Chart through natural-language prompts. The assistant uses the Stock Chart's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read settings and series data, set or reset the range, select a period, change the series type, update the latest point, or replace the data.

## Step 1: Register the Stock Chart

Add the Stock Chart to the page. Then load its tools with `StockChartWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/stock-chart-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/stock-chart-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/stock-chart-cs1" %}

> The preview shows the Stock Chart. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Stock Chart provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the StockChart configuration: title, series, indicators, periods and the data range. | Yes |
| `getSeriesData` | Returns the OHLC and volume points of one StockChart series. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `setRange` | Sets the visible date range of the StockChart, clamped to its data. | Yes |
| `resetRange` | Shows the full data range of the StockChart. | Yes |
| `selectPeriod` | Applies one of the StockChart period buttons, for example 1M, YTD or All. | Yes |
| `setSeriesType` | Changes the StockChart series type, of one series or of all. | Yes |
| `addIndicator` | Adds a technical indicator to the StockChart. | Yes |
| `removeIndicator` | Removes a technical indicator from the StockChart. | Yes |
| `addTrendline` | Adds a trendline to a StockChart series. | Yes |

### Data editing tools

These tools change the Stock Chart's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `updateLastPoint` | Updates the last point of a StockChart series. | Yes | Yes |
| `updateDataSource` | Replaces the data of the StockChart or of one series. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Stock Chart permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `stockChart.config.read` | Read config. | `getInfo` |
| `stockChart.data.read` | Read data. | `getSeriesData` |
| `stockChart.data.replace` | Replace data. | `updateDataSource` |
| `stockChart.data.update` | Change data. | `updateLastPoint` |
| `stockChart.view.update` | Change the view. | `setRange`, `resetRange`, `selectPeriod`, `setSeriesType`, `addIndicator`, `removeIndicator`, `addTrendline` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the StockChart configuration: title, series, indicators, periods and the data range.
* `setRange`: Sets the visible date range of the StockChart, clamped to its data.
* `updateLastPoint`: Updates the last point of a StockChart series.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Stock Chart tools appear:** Call `WebMcp.Inject(StockChartWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Stock Chart feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Accumulation Chart](./accumulation-chart)
* [Range Selector](./range-selector)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
