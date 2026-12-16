---
layout: post
title: Spreadsheet in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Spreadsheet through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Spreadsheet in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Spreadsheet through natural-language prompts. The assistant uses the Spreadsheet's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read cells, ranges and sheets, filter ranges, freeze panes, edit cells, find and replace, autofill, insert hyperlinks, or copy and save the workbook.

## Step 1: Register the Spreadsheet

Add the Spreadsheet to the page. Then load its tools with `SpreadsheetWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/spreadsheet-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/spreadsheet-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/spreadsheet-cs1" %}

> The preview shows the Spreadsheet. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Spreadsheet provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getCellData` | Returns the value, formula and display text of one Spreadsheet cell. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getRangeData` | Returns the cells of a Spreadsheet range, row by row (paged), at most 100 rows and 25 columns. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSheetInfo` | Returns Spreadsheet sheet metadata (size, used range, protection, frozen panes) and no cell content. | Yes |
| `sheetList` | Returns the names of all Spreadsheet sheets, in order. | Yes |
| `evaluateFormula` | Computes a Spreadsheet formula such as "=SUM(A1:A5)" without writing it to a cell. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `find` | Finds a value in a Spreadsheet sheet or range and returns the matching cell addresses. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `filterRange` | Shows only the Spreadsheet rows of a range that match a column condition, or clears the filter. | Yes |
| `freezePanes` | Freezes rows, columns or both of the active Spreadsheet sheet while scrolling, or unfreezes them. | Yes |

### Data editing tools

These tools change the Spreadsheet's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `editCell` | Writes a value or a formula (starting with "=", with bounded ranges such as A2:A10) into one Spreadsheet cell. | Yes | Yes |
| `findReplace` | Replaces every match of a value on the active Spreadsheet sheet. | Yes | Yes |
| `autofill` | Extends the series or pattern of a Spreadsheet source range into a fill range. | Yes | Yes |
| `insertHyperlink` | Inserts a clickable http, https or mailto link, or a link to a sheet cell, into a Spreadsheet cell. | Yes | Yes |
| `undo` | Reverses the last action in the Spreadsheet undo history (user actions), once per call. | Yes | Yes |
| `formatCells` | Applies font, color and background formatting to a Spreadsheet range without changing values. | Yes | Yes |
| `setNumberFormat` | Applies a named number format (Currency, Percentage, Date and others) to a Spreadsheet range. | Yes | Yes |
| `addConditionalFormat` | Adds a conditional formatting rule that highlights Spreadsheet cells by their values. | Yes | Yes |
| `toggleWrap` | Turns text wrapping on or off for a Spreadsheet range. | Yes | Yes |
| `mergeCells` | Merges a Spreadsheet range into one cell. | Yes | Yes |
| `addDataValidation` | Adds a data validation rule or dropdown list to a Spreadsheet range. | Yes | Yes |
| `insertRowsColumns` | Inserts blank rows or columns into the active Spreadsheet sheet at a 1-based position. | Yes | Yes |
| `deleteRowsColumns` | Deletes rows or columns of the active Spreadsheet sheet at a 1-based position, with their content. | Yes | Yes |
| `insertSheet` | Inserts blank Spreadsheet sheets at a 0-based position, after the last sheet by default. | Yes | Yes |
| `sortRange` | Sorts the rows of a Spreadsheet range by one column. | Yes | Yes |
| `insertChart` | Inserts a Spreadsheet chart for a range, or for space-separated ranges such as "A1:A11 E1:E11". | Yes | Yes |
| `cut` | Cuts a Spreadsheet range to the clipboard. | Yes | Yes |
| `paste` | Pastes the clipboard into a Spreadsheet range. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `copy` | Copies a Spreadsheet range to the clipboard without changing it. | Yes |
| `save` | Downloads the Spreadsheet as a file (xlsx, xls, xlsb, csv or pdf), only when the user asks to save or export. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Spreadsheet permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `spreadsheet.cells.read` | Read the cells. | `getCellData`, `getRangeData`, `find` |
| `spreadsheet.cells.update` | Change the cells. | `editCell`, `findReplace`, `autofill`, `insertHyperlink`, `undo`, `sortRange` |
| `spreadsheet.charts.create` | Add charts. | `insertChart` |
| `spreadsheet.clipboard.read` | Read the clipboard. | `copy` |
| `spreadsheet.clipboard.write` | Change the clipboard. | `cut`, `paste` |
| `spreadsheet.export.run` | Run export. | `save` |
| `spreadsheet.format.update` | Change the format. | `formatCells`, `setNumberFormat`, `addConditionalFormat`, `toggleWrap`, `mergeCells` |
| `spreadsheet.formulas.read` | Read the formulas. | `evaluateFormula` |
| `spreadsheet.sheets.create` | Add sheets. | `insertSheet` |
| `spreadsheet.sheets.read` | Read the sheets. | `getSheetInfo`, `sheetList` |
| `spreadsheet.structure.delete` | Delete structure. | `deleteRowsColumns` |
| `spreadsheet.structure.update` | Change the structure. | `insertRowsColumns` |
| `spreadsheet.validation.update` | Change the validation. | `addDataValidation` |
| `spreadsheet.view.update` | Change the view. | `filterRange`, `freezePanes` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getCellData`: Returns the value, formula and display text of one Spreadsheet cell.
* `filterRange`: Shows only the Spreadsheet rows of a range that match a column condition, or clears the filter.
* `editCell`: Writes a value or a formula (starting with "=", with bounded ranges such as A2:A10) into one Spreadsheet cell.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Spreadsheet tools appear:** Call `WebMcp.Inject(SpreadsheetWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Spreadsheet feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Pivot Table](./pivot-table)
* [Query Builder](./query-builder)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
