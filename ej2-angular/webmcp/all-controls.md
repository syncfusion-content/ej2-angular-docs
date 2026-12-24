---
layout: post
title: Supported components in Angular WebMCP | Syncfusion
description: The 30 Syncfusion Angular components that support WebMCP, with their tool counts and the module to inject for each.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Supported components in Angular WebMCP

WebMCP supports 30 Syncfusion® Angular components. Each component provides its own tools. A tool is one action an AI assistant can take, such as sorting a Data Grid or adding a Scheduler event.

The following table lists each component with its number of tools. The columns mean:

* **Tools:** the total number of tools the component provides.
* **Tools that require approval:** tools that run only after the user approves. See [Approvals](./approvals).
* **Tools disabled by default:** tools that are not exposed until you list them in `enabledTools`. See [Turn tools on or off](./turn-tools-on-or-off).

| Component | Tools | Tools that require approval | Tools disabled by default |
|---|---|---|---|
| [Data Grid](./controls/data-grid) | 53 | 11 | 6 |
| [Tree Grid](./controls/tree-grid) | 35 | 8 | 1 |
| [Gantt Chart](./controls/gantt-chart) | 38 | 17 | 3 |
| [Scheduler](./controls/scheduler) | 5 | 3 | 0 |
| [Kanban](./controls/kanban) | 12 | 5 | 6 |
| [Pivot Table](./controls/pivot-table) | 23 | 4 | 1 |
| [Spreadsheet](./controls/spreadsheet) | 28 | 20 | 0 |
| [Query Builder](./controls/query-builder) | 20 | 8 | 0 |
| [File Manager](./controls/file-manager) | 20 | 5 | 7 |
| [ListView](./controls/list-view) | 18 | 0 | 1 |
| [Form Builder](./controls/form-builder) | 14 | 5 | 1 |
| [Form Renderer](./controls/form-renderer) | 13 | 4 | 0 |
| [DOCX Editor](./controls/docx-editor) | 27 | 11 | 4 |
| [PDF Viewer](./controls/pdf-viewer) | 25 | 7 | 0 |
| [Rich Text Editor](./controls/rich-text-editor) | 19 | 14 | 2 |
| [Block Editor](./controls/block-editor) | 13 | 8 | 1 |
| [Image Editor](./controls/image-editor) | 24 | 20 | 0 |
| [Chart](./controls/chart) | 32 | 9 | 2 |
| [Accumulation Chart](./controls/accumulation-chart) | 13 | 3 | 0 |
| [Stock Chart](./controls/stock-chart) | 11 | 2 | 0 |
| [Range Selector](./controls/range-selector) | 10 | 3 | 0 |
| [Sankey Chart](./controls/sankey-chart) | 9 | 6 | 0 |
| [Maps](./controls/maps) | 16 | 8 | 0 |
| [Diagram](./controls/diagram) | 24 | 21 | 5 |
| [Ribbon](./controls/ribbon) | 21 | 7 | 0 |
| [Dialog](./controls/dialog) | 5 | 1 | 0 |
| [Switch](./controls/switch) | 5 | 3 | 2 |
| [DropDownButton](./controls/drop-down-button) | 5 | 0 | 1 |
| [AutoComplete](./controls/auto-complete) | 13 | 7 | 4 |
| [NumericTextBox](./controls/numerictextbox) | 8 | 7 | 1 |

## Tool categories

Every tool belongs to one of four kinds.

* **Read:** returns data or settings, and never changes anything. For example, `getCurrentViewRecords`.
* **Change the view:** changes what the user sees, not the data. For example, `sortByColumn`.
* **Change data:** changes the component's data. For example, `setCellValue`. Most of these ask the user.
* **Export:** sends data out of the page, such as a file or the clipboard. For example, `exportGrid`. These always ask the user.

## Tools that are disabled by default

Some tools are off until you turn them on, because most apps do not need them or they act on the whole component, such as `clearDiagram` or `enforceProtection`. Each component page lists them. To turn one on, list it in `enabledTools` together with the other tools you want. See [Turn tools on or off](./turn-tools-on-or-off).

## Tools that return records

Tools that return whole data records, such as `getCurrentViewRecords`, are exposed to browser AI assistants only when you set `allowRawDataRead: true`. Your own MCP server always get them, with protected fields masked. See [Protect data fields](./protect-data-fields).

## Modules

Each component type has its own WebMCP module. Inject the module of each component type you use, once, before the component renders.

| Component | Module |
|---|---|
| Data Grid | `GridWebMcp` |
| Tree Grid | `TreeGridWebMcp` |
| Gantt Chart | `GanttWebMcp` |
| Scheduler | `ScheduleWebMcp` |
| Kanban | `KanbanWebMcp` |
| Pivot Table | `PivotViewWebMcp` |
| Spreadsheet | `SpreadsheetWebMcp` |
| Query Builder | `QueryBuilderWebMcp` |
| File Manager | `FileManagerWebMcp` |
| ListView | `ListViewWebMcp` |
| Form Builder | `FormBuilderWebMcp` |
| Form Renderer | `FormRendererWebMcp` |
| DOCX Editor | `DocumentEditorWebMcp` |
| PDF Viewer | `PdfViewerWebMcp` |
| Rich Text Editor | `RichTextEditorWebMcp` |
| Block Editor | `BlockEditorWebMcp` |
| Image Editor | `ImageEditorWebMcp` |
| Chart | `ChartWebMcp` |
| Accumulation Chart | `AccumulationChartWebMcp` |
| Stock Chart | `StockChartWebMcp` |
| Range Selector | `RangeNavigatorWebMcp` |
| Sankey Chart | `SankeyWebMcp` |
| Maps | `MapsWebMcp` |
| Diagram | `DiagramWebMcp` |
| Ribbon | `RibbonWebMcp` |
| Dialog | `DialogWebMcp` |
| Switch | `SwitchWebMcp` |
| DropDownButton | `DropDownButtonWebMcp` |
| AutoComplete | `AutoCompleteWebMcp` |
| NumericTextBox | `NumericTextBoxWebMcp` |

## See also

* [Prompt examples](./prompt-examples)
* [Roles and permissions](./roles-and-permissions)
