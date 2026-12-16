---
layout: post
title: Range Selector in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Range Selector through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Range Selector in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Range Selector through natural-language prompts. The assistant uses the Range Selector's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read settings and the selected data, set or reset the range, select a period, update the series, replace the data, or export and print the component.

## Step 1: Register the Range Selector

Add the Range Selector to the page. Then load its tools with `RangeNavigatorWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/range-selector-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/range-selector-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/range-selector-cs1" %}

> The preview shows the Range Selector. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Range Selector provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the RangeNavigator configuration, its data range and the selected range. | Yes |
| `getSelectedData` | Returns the data points of one RangeNavigator series inside the selected range. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `setRange` | Selects a range in the RangeNavigator, clamped to its data range. | Yes |
| `resetRange` | Selects the full data range of the RangeNavigator. | Yes |
| `selectPeriod` | Applies one period-selector button of the RangeNavigator. | Yes |
| `updateSeries` | Updates one RangeNavigator series: type (Line, Area, StepLine), colours, width, fields. | Yes |
| `updateAxis` | Updates the RangeNavigator axis: minimum, maximum, interval, labels, grouping. | Yes |

### Data editing tools

These tools change the Range Selector's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `updateDataSource` | Replaces the data of the RangeNavigator or of one of its series. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `export` | Exports the RangeNavigator as PNG, JPEG, SVG or PDF. | Yes |
| `print` | Prints the RangeNavigator. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Range Selector permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `rangeNavigator.chart.export` | Export, copy or print chart. | `export` |
| `rangeNavigator.chart.print` | Print chart. | `print` |
| `rangeNavigator.data.read` | Read data. | `getSelectedData` |
| `rangeNavigator.data.update` | Change data. | `updateDataSource` |
| `rangeNavigator.selection.update` | Change selection. | `setRange`, `resetRange`, `selectPeriod` |
| `rangeNavigator.view.read` | Read view. | `getInfo` |
| `rangeNavigator.view.update` | Change the view. | `updateSeries`, `updateAxis` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the RangeNavigator configuration, its data range and the selected range.
* `setRange`: Selects a range in the RangeNavigator, clamped to its data range.
* `updateDataSource`: Replaces the data of the RangeNavigator or of one of its series.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Range Selector tools appear:** Call `WebMcp.Inject(RangeNavigatorWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Range Selector feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Stock Chart](./stock-chart)
* [Sankey Chart](./sankey-chart)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
