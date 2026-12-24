---
layout: post
title: Data Grid in Angular WebMCP | Syncfusion
description: Let AI assistants work with the Syncfusion Angular Data Grid through WebMCP, with setup steps, the tools it provides and the permissions they need.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Data Grid in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Data Grid through natural-language prompts. The assistant uses the Grid's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to:

* Read the selected, filtered or current-page records.
* Sort, filter, group, search and page the Grid.
* Show, hide, reorder or resize columns.
* Update, add or delete records, after the user approves.
* Export the data to Excel, CSV or PDF, copy it, or print it, after the user approves.

## Register the Data Grid

Add the Data Grid to the page. Then load the Grid tools with `WebMcp.Inject(GridWebMcp)` and connect the Grid with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/data-grid-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/data-grid-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/data-grid-cs1" %}

> The preview shows the Grid. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Tools appear as `orders_sortByColumn` and so on. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role, so the AI assistant can add, edit and delete records. For a read-only user, return `roles: ['Reader']` instead. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can also change and export data. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

> This sample turns on sorting, filtering and editing (`editSettings` with `EditService` and `ToolbarService`), so the AI assistant can sort, filter, add, edit and delete records. To use other tools, turn on their features as shown in the next step.

## Enable the Grid features

Each tool uses a Grid feature. If the feature is off, the tool fails with a message that names what is missing. Inject the module and set the property for the tools your app uses.

| Tools | Module to inject | Property to set |
|---|---|---|
| `sortByColumn`, `clearSorting` | `Sort` | `allowSorting: true` |
| `filterByColumn`, `clearFiltering` | `Filter` | `allowFiltering: true` |
| `navigateToPage` | `Page` | `allowPaging: true` |
| `groupColumn`, `ungroupColumn`, `clearGrouping`, `groupExpandAll`, `groupCollapseAll` | `Group` | `allowGrouping: true` |
| `setCellValue`, `setRowData`, `addRecord`, `deleteRecord`, `startEdit`, `endEdit`, `closeEdit`, `saveBulkChanges` | `Edit` | `editSettings` with `allowEditing`, `allowAdding` or `allowDeleting` |
| `exportGrid` (Excel and CSV) | `ExcelExport` | `allowExcelExport: true` |
| `exportGrid` (PDF) | `PdfExport` | `allowPdfExport: true` |
| `reorderColumns`, `reorderColumnByIndex` | `Reorder` | `allowReordering: true` |
| `openColumnChooser` | `ColumnChooser` | `showColumnChooser: true` |

## Tools

The Data Grid provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSelectedRecords` | Returns the currently selected Grid records. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSelectedRowIndexes` | Returns the 0-based indexes of the selected Grid rows. | Yes |
| `getCurrentViewRecords` | Returns the visible records on the current Grid page. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getFilteredRecords` | Returns the records matching the active Grid filters. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getColumns` | Returns the Grid column definitions (field, headerText, type, visible, isPrimaryKey). | Yes |
| `getColumnByField` | Returns one Grid column definition by its field name. | Yes |
| `getColumnByUid` | Returns one Grid column definition by its uid. | Yes |
| `getPrimaryKeyFieldNames` | Returns the Grid primary key field names. | Yes |
| `getColumnFieldNames` | Returns the Grid column field names. | Yes |
| `getVisibleColumns` | Returns the visible Grid column definitions. | Yes |
| `getBatchChanges` | Returns the pending Grid batch edits: added, changed and deleted records. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees, such as sorting or selection. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `navigateToPage` | Navigates the Grid to a 1-based page number. | Yes |
| `sortByColumn` | Sorts the Grid by a column in Ascending or Descending direction. | Yes |
| `clearSorting` | Clears all active sorting from the Grid. | Yes |
| `filterByColumn` | Applies a filter predicate to a Grid column. | Yes |
| `clearFiltering` | Clears active filters from the Grid, or only those of the given fields. | Yes |
| `groupColumn` | Groups the Grid by the specified column field name. | Yes |
| `ungroupColumn` | Removes grouping by the specified column field name from the Grid. | Yes |
| `search` | Runs a full-text search across visible Grid columns. | Yes |
| `selectRows` | Selects one or more Grid rows by 0-based index on the current page. | Yes |
| `clearSelection` | Clears all row and cell selections in the Grid. | Yes |
| `showColumns` | Shows Grid columns by field name. | Yes |
| `hideColumns` | Hides Grid columns by field name. | Yes |
| `autoFitColumns` | Fits Grid column widths to their content. | Yes |
| `reorderColumns` | Moves a Grid column to the position of another column, by field name. | Yes |
| `reorderColumnByIndex` | Moves a Grid column from one 0-based column index to another. | Yes |
| `refreshColumns` | Re-renders the Grid columns from their current definitions. | Yes |
| `openColumnChooser` | Opens the Grid column chooser for the user. | Yes |
| `clearGrouping` | Removes all grouping from the Grid. | Yes |
| `groupExpandAll` | Expands every group of the Grid. | Yes |
| `groupCollapseAll` | Collapses every group of the Grid. | Yes |
| `pinRows` | Pins Grid rows of the current page to the top, by primary key. | Yes |
| `unpinRows` | Unpins Grid rows of the current page, by primary key. | Yes |
| `refresh` | Re-renders the Grid from its data. | No |
| `refreshHeader` | Re-renders the Grid header row. | No |
| `showSpinner` | Shows the Grid loading spinner. | No |
| `hideSpinner` | Hides the Grid loading spinner. | No |
| `enableToolbarItems` | Enables or disables Grid toolbar items by item id. | No |
| `selectCells` | Selects Grid cells by 0-based row index and column indexes on the current page. | Yes |
| `selectRowByRange` | Selects the Grid rows from a start to an end 0-based index on the current page. | Yes |
| `startEdit` | Opens the Grid editor on the selected row for the user. | Yes |
| `closeEdit` | Closes the open Grid edit without saving. | Yes |

### Data editing tools

These tools change the Grid's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setCellValue` | Updates a single Grid cell value identified by primary key and field name. | Yes | Yes |
| `setRowData` | Updates the given fields of a Grid row identified by primary key. | Yes | Yes |
| `addRecord` | Inserts a new record into the Grid. | Yes | Yes |
| `deleteRecord` | Deletes one Grid record identified by primary key. | Yes | Yes |
| `endEdit` | Saves the open Grid edit, after approval. | Yes | Yes |
| `saveBulkChanges` | Writes the same field values to several Grid rows by primary key, after approval. | Yes | Yes |
| `changeDataSource` | Replaces the Grid data with the given records, after approval. | No | Yes |
| `reorderRows` | Moves Grid rows of the current page to another 0-based row index, after approval. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `exportGrid` | Exports Grid data to Excel, CSV, or PDF for the user, after approval. | Yes |
| `copy` | Copies the selected Grid rows to the clipboard, after approval. | Yes |
| `print` | Prints the Grid, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `refresh`, `refreshHeader`, `showSpinner`, `hideSpinner`, `enableToolbarItems`, `changeDataSource`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Grid should expose.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    name: 'orders',
    enabledTools: ['getSelectedRecords', 'sortByColumn', 'filterByColumn', 'clearFiltering', 'refresh']
    // ...other options
};
{% endhighlight %}
{% endtabs %}

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Data Grid permissions.

| Permission | What it allows |
|---|---|
| `grid.columns.read` | Read the column settings. |
| `grid.rows.read` | Read the selected rows and pending batch edits. |
| `grid.data.read` | Read the records on the current page or that match the filters. |
| `grid.view.update` | Change the view: sort, filter, group, search, page, show, hide and reorder columns. |
| `grid.selection.update` | Select and clear rows or cells. |
| `grid.rows.update` | Update records, edit cells and reorder rows. |
| `grid.rows.create` | Add records. |
| `grid.rows.delete` | Delete records. |
| `grid.rows.export` | Export, copy and print. |

For a read-only user, give only the `read`, `view` and `selection` permissions. See [Roles and permissions](../roles-and-permissions).

## Bulk changes by condition (optional)

By default, the Data Grid tools change records one by one or by primary key. To change every row that matches a condition, such as "every order shipped to London", inject `BulkJobsWebMcp` and enable `bulkJobs` with `WebMcp.configure` before registering components. This adds two Grid tools and three page-level tools that track the job. These Grid bulk operations require local array data; they do not support a remote `DataManager`.

| Tool | What it does | Permission | Requires approval |
|---|---|---|---|
| `bulkUpdateRows` | Updates fields on every Grid row matching all supplied conditions. Returns a job id; check progress with `page_jobStatus`. | `grid.rows.update` | Yes |
| `bulkDeleteRows` | Deletes every Grid row matching all supplied conditions. Returns a job id; check progress with `page_jobStatus`. | `grid.rows.delete` | Yes |

### Page-level job tools

The add-on also adds these page-level tools to track, cancel and retry jobs.

| Tool | What it does | Permission | Requires approval |
|---|---|---|---|
| `page_jobStatus` | Reports job progress, including completed, failed, and skipped batches. | `page.jobs.read` | No |
| `page_cancelJob` | Cancels a running job before its next batch; completed batches remain done. | `page.jobs.write` | No |
| `page_retryJobBatch` | Retries one failed batch using its idempotency key. | `page.jobs.write` | Yes |

Their registration and options are described in [API reference](../api-reference).

## Test with the AI assistant

Ask the AI assistant in natural language. For example:

| Prompt | What happens |
|---|---|
| "Show orders shipped to London." | The Grid filters the Ship City column. |
| "Sort by freight, highest first." | The Grid sorts the Freight column in descending order. |
| "Change the freight of order 10248 to 40." | The assistant asks to update the cell, and the change runs after the user approves. |
| "Export this view to Excel." | The Grid exports after the user approves. |

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give the `rows.update`, `rows.create`, `rows.delete` and `rows.export` permissions only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.
* Mark private columns, such as email, in `fields`. See [Protect data fields](../protect-data-fields).

## Troubleshooting

**No Data Grid tools appear:** Inject `GridWebMcp` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Grid feature and inject its module, as shown in [Step 2](#step-2-enable-the-grid-features).

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`. Tools that require approval are not exposed without it.

## See also

* [Supported components](../all-controls)
* [Tree Grid](./tree-grid)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
