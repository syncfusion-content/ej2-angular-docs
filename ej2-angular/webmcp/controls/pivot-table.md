---
layout: post
title: Pivot Table in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Pivot Table through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Pivot Table in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Pivot Table through natural-language prompts. The assistant uses the Pivot Table's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to add, remove and move fields between axes, filter the report, replace the data source, or export to Excel, PDF or CSV.

## Step 1: Register the Pivot Table

Add the Pivot Table to the page. Then load its tools with `PivotViewWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/pivot-table-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/pivot-table-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/pivot-table-cs1" %}

> The preview shows the Pivot Table. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Pivot Table provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `addFieldToAxis` | Adds a field to the rows, columns, values or filters axis of the Pivot Table. | Yes |
| `removeFieldFromAxis` | Removes a field from an axis of the Pivot Table. | Yes |
| `moveFieldBetweenAxes` | Moves a field from one axis of the Pivot Table to another. | Yes |
| `applyFiltering` | Applies member, label, date, number or value filters to fields of the Pivot Table. | Yes |
| `clearAllFilters` | Removes every filter from the Pivot Table. | Yes |
| `applySorting` | Sorts fields of the Pivot Table by member name, Ascending or Descending. | Yes |
| `clearSorting` | Removes every member sort from the Pivot Table. | Yes |
| `applyValueSorting` | Sorts the Pivot Table by the values under a header. | Yes |
| `drillDownField` | Expands a field on the rows or columns of the Pivot Table, or only the given members. | Yes |
| `drillUpField` | Collapses a field on the rows or columns of the Pivot Table, or only the given members. | Yes |
| `expandAllHeaders` | Expands every header of the Pivot Table. | Yes |
| `collapseAllHeaders` | Collapses every header of the Pivot Table. | Yes |
| `applyConditionalFormatting` | Adds conditional formatting rules to the values of the Pivot Table. | Yes |
| `clearConditionalFormatting` | Removes every conditional formatting rule from the Pivot Table. | Yes |
| `applyNumberFormat` | Sets the number format of value fields of the Pivot Table, such as C2 or P1. | Yes |
| `clearNumberFormatting` | Removes every number format from the Pivot Table. | Yes |
| `manageCalculatedField` | Creates, updates or deletes a calculated field of the Pivot Table from a formula. | Yes |
| `setChartType` | Sets the series type of the Pivot Table chart, such as Column, Line or Pie. | Yes |
| `toggleViewMode` | Shows the Pivot Table as a table, a chart, or both. | Yes |

### Data editing tools

These tools change the Pivot Table's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setDataSource` | Replaces the records the Pivot Table summarises with the given records. | No | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `exportToExcel` | Exports the Pivot Table report to an Excel file. | Yes |
| `exportToPDF` | Exports the Pivot Table report to a PDF file. | Yes |
| `exportToCSV` | Exports the Pivot Table report to a CSV file. | Yes |

## Enable additional tools

The following tools are disabled by default: `setDataSource`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Pivot Table should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Pivot Table permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `pivot.calculatedFields.update` | Change calculatedFields. | `manageCalculatedField` |
| `pivot.data.export` | Export, copy or print the data. | `exportToExcel`, `exportToPDF`, `exportToCSV` |
| `pivot.data.update` | Change the data. | `setDataSource` |
| `pivot.formatting.update` | Change the formatting. | `applyConditionalFormatting`, `clearConditionalFormatting`, `applyNumberFormat`, `clearNumberFormatting` |
| `pivot.report.update` | Change the report. | `addFieldToAxis`, `removeFieldFromAxis`, `moveFieldBetweenAxes`, `applyFiltering`, `clearAllFilters`, `applySorting`, `clearSorting`, `applyValueSorting`, `drillDownField`, `drillUpField`, `expandAllHeaders`, `collapseAllHeaders` |
| `pivot.view.update` | Change the view. | `setChartType`, `toggleViewMode` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `addFieldToAxis`: Adds a field to the rows, columns, values or filters axis of the Pivot Table.
* `setDataSource`: Replaces the records the Pivot Table summarises with the given records. Disabled by default.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Pivot Table tools appear:** Call `WebMcp.Inject(PivotViewWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Pivot Table feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Kanban](./kanban)
* [Spreadsheet](./spreadsheet)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
