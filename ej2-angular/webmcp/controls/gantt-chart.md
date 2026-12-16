---
layout: post
title: Gantt Chart in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Gantt Chart through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Gantt Chart in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Gantt Chart through natural-language prompts. The assistant uses the Gantt Chart's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read tasks, task details and critical tasks, expand and collapse the task hierarchy, filter and sort, create, update, split or delete tasks, or export to Excel, CSV or PDF.

## Step 1: Register the Gantt Chart

Add the Gantt Chart to the page. Then load its tools with `GanttWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/gantt-chart-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/gantt-chart-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/gantt-chart-cs1" %}

> The preview shows the Gantt Chart. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Gantt Chart provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getProjectTasks` | Returns the tasks the Gantt currently shows, as their bound data. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getTaskDetails` | Returns the scheduling details of one Gantt task: critical flag, slack, segments and taskbar geometry. | Yes |
| `getCriticalTasks` | Returns the Gantt tasks on the critical path, as their bound data. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getVisibleTasksHierarchy` | Returns the key, parent, level and expand state of every expanded Gantt task. | Yes |
| `getTaskById` | Returns the scheduling details of one Gantt task (same as getTaskDetails). | No |
| `getRecordByID` | Returns the bound data of one Gantt task, by its key. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getGanttColumns` | Returns the Gantt column definitions (field, headerText, visible, isPrimaryKey). | Yes |
| `getGridColumns` | Returns the column definitions of the Gantt task grid (field, headerText, visible, isPrimaryKey). | Yes |
| `getUndoActions` | Returns the names of the Gantt actions that undo can revert, oldest first. | Yes |
| `getRedoActions` | Returns the names of the Gantt actions that redo can reapply, oldest first. | Yes |
| `searchTasks` | Finds matching Gantt task keys without changing the displayed view. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `manageHierarchy` | Expands or collapses Gantt tasks: all of them, one by key, or by row index. | Yes |
| `filterTasks` | Filters the Gantt tasks on one column. | Yes |
| `sortTasks` | Sorts the Gantt tasks by one column. | Yes |
| `clearFiltering` | Clears the Gantt filters, on the given columns or on all of them. | Yes |
| `clearSorting` | Clears the Gantt sort. | Yes |
| `reorderColumns` | Moves one or more Gantt columns before another column. | Yes |
| `zoomTimeline` | Zooms the Gantt timeline in, out, or to fit the project. | Yes |
| `scrollToTask` | Scrolls the Gantt chart to one task, by key. | Yes |
| `scrollToDate` | Scrolls the Gantt timeline to a date (ISO 8601). | Yes |
| `updateProjectDates` | Sets the Gantt timeline start and end dates (ISO 8601), optionally rounding the timeline. | Yes |

### Data editing tools

These tools change the Gantt Chart's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `createTask` | Adds one Gantt task from field values, including its key, at a row position. | Yes | Yes |
| `updateTask` | Sets field values of one Gantt task, by key. | Yes | Yes |
| `deleteTask` | Deletes Gantt tasks, with their subtasks, by key. | Yes | Yes |
| `splitTask` | Splits one Gantt task into segments at dates (ISO 8601). | Yes | Yes |
| `mergeTask` | Merges segments of one Gantt task, by segment index pairs. | Yes | Yes |
| `convertToMilestone` | Turns one Gantt task into a milestone. | Yes | Yes |
| `indentTask` | Makes one Gantt task a subtask of the task above it. | Yes | Yes |
| `outdentTask` | Moves one Gantt subtask up one hierarchy level. | Yes | Yes |
| `reorderRows` | Moves Gantt rows, by shown row index, above, below or under another row. | Yes | Yes |
| `manageTaskDependencies` | Adds, updates or removes the predecessors of one Gantt task. | Yes | Yes |
| `undo` | Undoes the last change made in the Gantt. | Yes | Yes |
| `redo` | Redoes the last change undone in the Gantt. | Yes | Yes |
| `clearUndoCollection` | Clears the Gantt undo history for good. | No | Yes |
| `clearRedoCollection` | Clears the Gantt redo history for good. | No | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `excelExport` | Exports the Gantt tasks to a Excel file the user downloads. | Yes |
| `csvExport` | Exports the Gantt tasks to a CSV file the user downloads. | Yes |
| `pdfExport` | Exports the Gantt tasks to a PDF file the user downloads. | Yes |

## Enable additional tools

The following tools are disabled by default: `getTaskById`, `clearUndoCollection`, `clearRedoCollection`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Gantt Chart should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Gantt Chart permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `gantt.columns.read` | Read the columns. | `getGanttColumns`, `getGridColumns` |
| `gantt.dependencies.update` | Change the dependencies. | `manageTaskDependencies` |
| `gantt.history.read` | Read the history. | `getUndoActions`, `getRedoActions` |
| `gantt.history.update` | Change the history. | `undo`, `redo`, `clearUndoCollection`, `clearRedoCollection` |
| `gantt.tasks.create` | Add tasks. | `createTask` |
| `gantt.tasks.delete` | Delete tasks. | `deleteTask` |
| `gantt.tasks.export` | Export, copy or print the tasks. | `excelExport`, `csvExport`, `pdfExport` |
| `gantt.tasks.read` | Read the tasks. | `getProjectTasks`, `getTaskDetails`, `getCriticalTasks`, `getVisibleTasksHierarchy`, `getTaskById`, `getRecordByID`, `searchTasks` |
| `gantt.tasks.update` | Change the tasks. | `updateTask`, `splitTask`, `mergeTask`, `convertToMilestone`, `indentTask`, `outdentTask`, `reorderRows` |
| `gantt.view.update` | Change the view. | `manageHierarchy`, `filterTasks`, `sortTasks`, `clearFiltering`, `clearSorting`, `reorderColumns`, `zoomTimeline`, `scrollToTask`, `scrollToDate`, `updateProjectDates` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getProjectTasks`: Returns the tasks the Gantt currently shows, as their bound data.
* `manageHierarchy`: Expands or collapses Gantt tasks: all of them, one by key, or by row index.
* `createTask`: Adds one Gantt task from field values, including its key, at a row position.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Gantt Chart tools appear:** Call `WebMcp.Inject(GanttWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Gantt Chart feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Tree Grid](./tree-grid)
* [Scheduler](./scheduler)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
