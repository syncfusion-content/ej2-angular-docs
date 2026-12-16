---
layout: post
title: Tree Grid in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Tree Grid through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Tree Grid in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Tree Grid through natural-language prompts. The assistant uses the Tree Grid's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read current, visible, selected or checked records, sort and filter, edit, add or delete records, or export the data.

## Step 1: Register the Tree Grid

Add the Tree Grid to the page. Then load its tools with `TreeGridWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/tree-grid-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/tree-grid-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/tree-grid-cs1" %}

> The preview shows the Tree Grid. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Tree Grid provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getCurrentViewRecords` | Returns the TreeGrid records of the current page, parents and children, as column fields. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getVisibleRecords` | Returns the TreeGrid records that are shown, leaving out the children of collapsed rows. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSelectedRecords` | Returns the selected TreeGrid records, as column fields. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getCheckedRecords` | Returns the TreeGrid records whose checkbox is checked, as column fields. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSelectedRowIndexes` | Returns the 0-based indexes of the selected TreeGrid rows. | Yes |
| `getSelectedRowCellIndexes` | Returns the selected TreeGrid cells as row indexes with their cell indexes. | Yes |
| `getCheckedRowIndexes` | Returns the 0-based indexes of the checked TreeGrid rows. | Yes |
| `getRowCount` | Returns how many TreeGrid rows are rendered. | No |
| `getColumns` | Returns the TreeGrid column definitions (field, headerText, type, visible, isPrimaryKey). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `sortByColumn` | Sorts the TreeGrid by one column, keeping each child row under its parent. | Yes |
| `clearSorting` | Removes all sorting from the TreeGrid. | Yes |
| `removeSortColumn` | Removes the sort of one TreeGrid column and keeps the other sorted columns. | Yes |
| `filterByColumn` | Filters the TreeGrid by one column. | Yes |
| `clearFiltering` | Removes all filters from the TreeGrid. | Yes |
| `search` | Searches the TreeGrid columns the agent may read for a text. | Yes |
| `navigateToPage` | Shows one page of the TreeGrid, when paging is on. | Yes |
| `expandAll` | Expands every parent row of the TreeGrid, so all child rows are shown. | Yes |
| `collapseAll` | Collapses every parent row of the TreeGrid, so only root rows are shown. | Yes |
| `showColumns` | Shows hidden TreeGrid columns, by field name. | Yes |
| `hideColumns` | Hides TreeGrid columns, by field name. | Yes |
| `autoFitColumns` | Fits the width of TreeGrid columns to their content. | Yes |
| `reorderColumns` | Moves a TreeGrid column to the position of another column, by field names. | Yes |
| `freezeColumns` | Freezes the first TreeGrid columns on the left, so they stay visible when scrolling sideways. | Yes |
| `selectRows` | Selects TreeGrid rows by their 0-based index in the current view, replacing the selection. | Yes |
| `selectCell` | Selects one TreeGrid cell, when the TreeGrid selects cells (selection mode Cell or Both). | Yes |
| `selectCheckboxes` | Checks the checkbox of TreeGrid rows by their 0-based index in the current view. | Yes |
| `clearSelection` | Clears all row and cell selections in the TreeGrid. | Yes |

### Data editing tools

These tools change the Tree Grid's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setCellValue` | Changes one cell of a TreeGrid row, after approval. | Yes | Yes |
| `setRowData` | Changes several fields of one TreeGrid row, after approval. | Yes | Yes |
| `addRecord` | Adds one record to the TreeGrid, after approval: at the top or bottom, or above, below or as a child of the target row. | Yes | Yes |
| `deleteRecord` | Deletes one TreeGrid record and all its child rows, after approval. | Yes | Yes |
| `reorderRows` | Moves TreeGrid rows above, below or into another row, after approval. | Yes | Yes |
| `indent` | Indents a TreeGrid row one level, after approval: it becomes the last child of the row above it. | Yes | Yes |
| `outdent` | Outdents a TreeGrid row one level, after approval: it becomes the next sibling of its parent. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `exportGrid` | Exports TreeGrid data to Excel, CSV, or PDF for the user, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `getRowCount`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Tree Grid should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Tree Grid permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `treegrid.columns.read` | Read the columns. | `getColumns` |
| `treegrid.data.read` | Read the data. | `getCurrentViewRecords`, `getVisibleRecords` |
| `treegrid.rows.create` | Add rows. | `addRecord` |
| `treegrid.rows.delete` | Delete rows. | `deleteRecord` |
| `treegrid.rows.export` | Export, copy or print the rows. | `exportGrid` |
| `treegrid.rows.read` | Read the rows. | `getSelectedRecords`, `getCheckedRecords`, `getSelectedRowIndexes`, `getSelectedRowCellIndexes`, `getCheckedRowIndexes`, `getRowCount` |
| `treegrid.rows.update` | Change the rows. | `setCellValue`, `setRowData`, `reorderRows`, `indent`, `outdent` |
| `treegrid.selection.update` | Change the selection. | `selectRows`, `selectCell`, `selectCheckboxes`, `clearSelection` |
| `treegrid.view.update` | Change the view. | `sortByColumn`, `clearSorting`, `removeSortColumn`, `filterByColumn`, `clearFiltering`, `search`, `navigateToPage`, `expandAll`, `collapseAll`, `showColumns`, `hideColumns`, `autoFitColumns`, `reorderColumns`, `freezeColumns` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getCurrentViewRecords`: Returns the TreeGrid records of the current page, parents and children, as column fields.
* `sortByColumn`: Sorts the TreeGrid by one column, keeping each child row under its parent.
* `setCellValue`: Changes one cell of a TreeGrid row, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Tree Grid tools appear:** Call `WebMcp.Inject(TreeGridWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Tree Grid feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Data Grid](./data-grid)
* [Gantt Chart](./gantt-chart)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
