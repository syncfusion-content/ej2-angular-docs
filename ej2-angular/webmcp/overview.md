---
layout: post
title: Angular WebMCP Overview and Features | Syncfusion
description: WebMCP lets AI assistants in the browser work with Syncfusion Angular components through natural-language prompts, safely and under your component.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# WebMCP Overview in Angular

WebMCP enables an AI assistant running in the browser work with Syncfusion® Angular components through natural-language prompts.

Instead of reading the page's HTML or simulating clicks, the AI assistant calls the component's own API through built-in **tools**. A tool is one action the component exposes, such as "sort by a column" or "update a cell". This makes the results reliable and accurate.

Once connected, a user can ask an AI assistant to:

* Sort, filter, group or page a Data Grid.
* Answer questions about the data, such as "Which orders ship to London?".
* Update, add or delete records, after the user approves.
* Book an event in the Scheduler, or move a card in the Kanban.
* Search a PDF document, or export data to Excel.

> WebMCP is an experimental browser feature. It needs a Chromium-based browser, such as Chrome or Edge, with WebMCP turned on. Availability and the required browser settings may change as the standard evolves.

## How it works

1. You add the WebMCP package to the application and register a component, such as the Data Grid, with the `ejsWebMcp` directive.
2. The component exposes its tools to the AI assistant in the browser.
3. The user asks for something in natural language, such as "Show orders from London".
4. The AI assistant picks a tool, and WebMCP checks that the user is allowed to use it.
5. The component does the work through its own API, as if the user had done it.

## Security and component

You decide what an AI assistant can do on your page. No action is permitted until you allow it.

* **Who can do what:** give each user role a list of allowed actions. See [Roles and permissions](./roles-and-permissions).
* **Ask before changes:** show the user what will change and allow them to approve or cancel. See [Approvals](./approvals).
* **Keep data private:** hide or mask columns such as email addresses. See [Protect data fields](./protect-data-fields).
* **Fewer tools:** expose only the tools your app needs, or make a component read-only. See [Turn tools on or off](./turn-tools-on-or-off).

## Supported components

WebMCP supports 30 Syncfusion® Angular components.

* **Data:** [Data Grid](./controls/data-grid), [Tree Grid](./controls/tree-grid), [Gantt Chart](./controls/gantt-chart), [Scheduler](./controls/scheduler), [Kanban](./controls/kanban), [Pivot Table](./controls/pivot-table), [Spreadsheet](./controls/spreadsheet), [Query Builder](./controls/query-builder), [File Manager](./controls/file-manager), [ListView](./controls/list-view)
* **Forms:** [Form Builder](./controls/form-builder), [Form Renderer](./controls/form-renderer)
* **Documents and editors:** [DOCX Editor](./controls/docx-editor), [PDF Viewer](./controls/pdf-viewer), [Rich Text Editor](./controls/rich-text-editor), [Block Editor](./controls/block-editor), [Image Editor](./controls/image-editor)
* **Charts, maps and diagrams:** [Chart](./controls/chart), [Accumulation Chart](./controls/accumulation-chart), [Stock Chart](./controls/stock-chart), [Range Selector](./controls/range-selector), [Sankey Chart](./controls/sankey-chart), [Maps](./controls/maps), [Diagram](./controls/diagram)
* **Layout and inputs:** [Ribbon](./controls/ribbon), [Dialog](./controls/dialog), [Switch](./controls/switch), [DropDownButton](./controls/drop-down-button), [AutoComplete](./controls/auto-complete), [NumericTextBox](./controls/numerictextbox)

## Key terms

| Term | Meaning |
|---|---|
| AI assistant | An AI chat or agent that runs in the user's browser and can use the tools on the page. |
| Tool | One action a component provides, such as `sortByColumn`. Each component has its own list of tools. |
| Register | Connect one component to WebMCP with the `ejsWebMcp` directive, so that its tools are exposed. |
| Permission | The right to use a group of tools, such as `grid.view.update` for sorting and filtering. You give permissions to roles. |
| Approval | A check where the user confirms a change before the tool runs. |

## Next steps

* [Getting started](./getting-started): add WebMCP to a Data Grid and test it in Chrome.
* [Prompt examples](./prompt-examples): see what users can ask.
* [Prepare for production](./getting-started#prepare-for-production): the checklist before you publish.
