---
layout: post
title: Prompt examples in Angular WebMCP | Syncfusion
description: Example requests users can give an AI agent for Syncfusion components with WebMCP, and the tool each one uses.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Prompt examples in Angular WebMCP

Users ask the AI assistant in their own words, and it picks the tools. The following examples show prompts that work well, the tools they use, and whether the user is asked to approve first.

> The AI assistant can use only the tools that the user's role allows. When it cannot do a request, it says why.

## Data Grid

The following requests apply to the [Data Grid](./controls/data-grid).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Show only orders from London, newest first." | `filterByColumn`, `sortByColumn` | No |
| "Group the orders by customer." | `groupColumn` | No |
| "Hide the Email column." | `hideColumns` | No |
| "Change the freight of order 10248 to 40." | `setCellValue` | Yes |
| "Delete order 10251." | `deleteRecord` | Yes |
| "Export this view to Excel." | `exportGrid` | Yes |

## Tree Grid

The following requests apply to the [Tree Grid](./controls/tree-grid).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Expand every task." | `expandAll` | No |
| "Move task 5 under task 4." | `indent` | Yes |

## Gantt Chart

The following requests apply to the [Gantt Chart](./controls/gantt-chart).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Which tasks are on the critical path?" | `getCriticalTasks` | No |
| "Zoom the timeline to weeks." | `zoomTimeline` | No |
| "Add a task "Testing" after "Development"." | `createTask` | Yes |

## Scheduler

The following requests apply to the [Scheduler](./controls/scheduler).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Show next week." | `changeView`, `navigateDate` | No |
| "Book a review meeting on Friday at 10 AM." | `createEvent` | Yes |

## Kanban

The following requests apply to the [Kanban](./controls/kanban).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "What is in the In Progress column?" | `getCards` (disabled by default) | No |
| "Move card 12 to Done." | `updateCard` | Yes |

## Pivot Table

The following requests apply to the [Pivot Table](./controls/pivot-table).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Show sales by country and year." | `addFieldToAxis` | No |
| "Switch to a chart." | `toggleViewMode` | No |

## Spreadsheet

The following requests apply to the [Spreadsheet](./controls/spreadsheet).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "What is the total of D2:D50?" | `evaluateFormula` | No |
| "Sort A2:F50 by amount, largest first." | `sortRange` | Yes |
| "Freeze the first row." | `freezePanes` | No |

## PDF Viewer

The following requests apply to the [PDF Viewer](./controls/pdf-viewer).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Go to page 4." | `goToPage` | No |
| "Find "termination" in the document." | `searchText` | No |
| "Download the document." | `download` | Yes |

## DOCX Editor

The following requests apply to the [DOCX Editor](./controls/docx-editor).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "How many pages is this document?" | `getPageCount` | No |
| "Replace "Contoso" with "Fabrikam" everywhere." | `replaceAll` | Yes |

## Chart

The following requests apply to the [Chart](./controls/chart).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Hide the 2023 series." | `setSeriesVisibility` | No |
| "Zoom into March to June." | `setZoom` | No |
| "Export the chart as PNG." | `export` | Yes |

## ListView

The following requests apply to the [ListView](./controls/list-view).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Which tasks are on the list?" | `getCurrentViewItems` | No |
| "Check the pull request task." | `checkItem` | No |
| "Sort the list from A to Z." | `setSortOrder` | No |

## Image Editor

The following requests apply to the [Image Editor](./controls/image-editor).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Rotate the image to the right." | `rotateImage` | Yes |
| "Crop the image to a square." | `cropImage` | Yes |
| "Zoom in on the image." | `zoomImage` | No |
| "Download the image as PNG." | `exportImage` | Yes |

## DropDownButton

The following requests apply to the [DropDownButton](./controls/drop-down-button).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "What can I do from the Actions menu?" | `getDropDownButtonItems` | No |
| "Open the Actions menu." | `openDropDownButtonPopup` | No |

## AutoComplete

The following requests apply to the [AutoComplete](./controls/auto-complete).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "Which fruits can I choose?" | `listSuggestions` | No |
| "Choose Banana." | `setValue` | Yes |
| "Clear the fruit." | `clearValue` | Yes |

## NumericTextBox

The following requests apply to the [NumericTextBox](./controls/numerictextbox).

| Prompt | Tools used | Requires approval |
|---|---|---|
| "What is the quantity?" | `getNumericState` | No |
| "Set the quantity to 25." | `setNumericValue` | Yes |
| "Allow at most 50." | `updateRange` | Yes |

## Write effective requests

Requests work best when they are specific.

* Name the data, such as "orders", "the 2023 series" or "page 4".
* Say the result you want: "highest first", "only London".
* For changes, say exactly what changes: "set freight of order 10248 to 40".

## See also

* [Supported components](./all-controls)
* [Approvals](./approvals)
