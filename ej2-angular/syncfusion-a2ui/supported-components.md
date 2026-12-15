---
layout: post
title: Supported Syncfusion A2UI Components for Angular | Syncfusion
description: Reference guide to all @syncfusion/ej2-angular-a2ui adapters, grouped by category with A2UI catalog IDs and brief descriptions.
control: Supported Components
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Supported Syncfusion Angular A2UI Components

The [Syncfusion A2UI for Angular package](https://www.npmjs.com/package/@syncfusion/ej2-angular-a2ui) ships a catalog of **100+ Syncfusion EJ2 Angular adapters** when the A2UI layout primitives from `basicCatalog` are included. Every adapter implements the A2UI v0.9 component contract, so an agent can stream any of them as part of a `createSurface` or `updateComponents` message and have it rendered by `<syncfusion-a2ui-provider>` with no extra wiring. Support for the rest of the Syncfusion EJ2 Angular library will be available in upcoming releases.

This page is the reference. Use it when you need to know the exact adapter id to put inside an A2UI component payload, or when you want to see the full shape of the catalog at a glance. The tutorial lives on [Getting Started](./getting-started); end-to-end Composer authoring lives on [A2UI Composer Walkthrough](./a2ui-composer/walkthrough).

## Data Grid & Trees

Tabular grid components for displaying, editing, and navigating structured row data.

| Component | Description |
| --- | --- |
| `SyncfusionDataGrid` | Paged, sortable, filterable, editable, virtualised data grid. |
| `SyncfusionTreeGrid` | Hierarchical grid with parent/child mapping. |
| `SyncfusionPivotView` | Pivot table with row and column fields, aggregation, and drill-down. |
| `SyncfusionKanban` | Kanban board with columns, swimlanes, drag-and-drop cards, and WIP limits. |
| `SyncfusionDashboard` | Dashboard layout of resizable tiles and panels that host other components. |
| `SyncfusionListView` | Vertical list of items with template, grouping, and selection. |
| `SyncfusionListBox` | Dual-list selection control for moving items between lists. |
| `SyncfusionTreeView` | Hierarchical tree with expand/collapse, checkboxes, and drag-and-drop. |

## Charts & Visualization

Charting, mapping, and diagram components for rendering quantitative, geographic, and node-link visuals.

| Component | Description |
| --- | --- |
| `SyncfusionChart` | 30+ chart types — line, bar, area, spline, stacking, radar, polar, bubble, range, hilo, waterfall, histogram. |
| `Syncfusion3DChart` | 3D column / bar variants. |
| `Syncfusion3DCircularChart` | 3D pie and doughnut variants. |
| `SyncfusionAccumulationChart` | Pie, doughnut, funnel, and pyramid charts for part-to-whole data. |
| `SyncfusionBulletChart` | Bullet chart comparing a measure against a target and qualitative ranges. |
| `SyncfusionStockChart` | Financial OHLC / candle chart with indicators and range selection. |
| `SyncfusionSmithChart` | Smith chart for transmission-line and RF impedance data. |
| `SyncfusionSparkline` | Compact inline chart for trends in a table cell or card. |
| `SyncfusionRangeSelector` | Chart paired with a range-selection slider and period buttons. |
| `SyncfusionCircularGauge` | Circular gauge with pointers, ranges, and annotations. |
| `SyncfusionLinearGauge` | Linear / horizontal gauge with pointers, ranges, and ticks. |
| `SyncfusionTreeMap` | Treemap for hierarchical, area-weighted data. |
| `SyncfusionSankey` | Sankey diagram for flow and quantity between nodes. |
| `SyncfusionDiagram` | Node-link diagramming — org charts, flowcharts, network maps, BPMN, and related shapes. |
| `SyncfusionHeatMap` | Heat map for density, matrix, or risk visualization. |
| `SyncfusionMaps` | Geographic / choropleth map with markers, bubbles, legends, and geographic data layers. |

## Scheduling & Planning

Components for visualizing appointments and tasks across calendar and timeline views.

| Component | Description |
| --- | --- |
| `SyncfusionScheduler` | Day, week, work-week, month, and agenda views with appointments, resources, and recurrence. |
| `SyncfusionGanttChart` | Gantt view with tasks, dependencies, baselines, and resource scheduling. |

## Navigation

Components that help users move through an app's sections, views, and pages.

| Component | Description |
| --- | --- |
| `SyncfusionAppBar` | Top application bar with title, leading icon, and overflow menu. |
| `SyncfusionTabs` | Horizontal / vertical tab strip with closable and lazy-loaded panes. |
| `SyncfusionStepper` | Linear / non-linear progress indicator for multi-step flows. |
| `SyncfusionToolbar` | Toolbar of buttons, toggles, and inputs grouped by purpose. |
| `SyncfusionBreadcrumb` | Hierarchical breadcrumb of links for the current location. |
| `SyncfusionMenu` | Vertical / horizontal menu with sub-menus, icons, and shortcuts. |
| `SyncfusionPager` | Numeric / previous-next pager for list or grid pagination. |
| `SyncfusionAccordion` | Collapsible panels that expand one or more sections at a time. |
| `SyncfusionCarousel` | Slideshow that cycles through images or content with navigation controls. |
| `SyncfusionRibbon` | Ribbon bar with tabs, groups, and command buttons. |
| `SyncfusionSidebar` | Collapsible side panel for navigation or auxiliary content. |
| `SyncfusionSplitter` | Resizable panes with horizontal or vertical splits. |

## Text Inputs

Single-line and constrained-format input controls for capturing short text and numeric values.

| Component | Description |
| --- | --- |
| `SyncfusionTextBox` | Single-line text input with validation, icons, and floating label. |
| `SyncfusionTextArea` | Multi-line text input with resizing and character counter. |
| `SyncfusionNumericTextBox` | Numeric input with min, max, step, and format options. |
| `SyncfusionMaskedTextBox` | Masked input for fixed-format strings — phone, zip, serial, etc. |
| `SyncfusionColorPicker` | Color selection with palette, RGB / HSL / HEX modes, and opacity. |
| `SyncfusionSlider` | Single-thumb or range slider with tick marks and tooltip. |
| `SyncfusionOTPInput` | One-time-passcode input with separate boxes per digit. |

## Date & Time

Date and time picker components for selecting single values, ranges, or times in standard formats.

| Component | Description |
| --- | --- |
| `SyncfusionCalendar` | Month, year, and decade view for picking a single date. |
| `SyncfusionDatePicker` | Text input + popup calendar for selecting a single date. |
| `SyncfusionDateRangePicker` | Two linked date inputs for selecting a start and end date. |
| `SyncfusionDateTimePicker` | Date picker with editable time spinner. |
| `SyncfusionTimePicker` | Time-only picker with hour, minute, second, and format options. |
| `SyncfusionTimeline` | Horizontal timeline for chronological events and milestones. |

## Buttons & Action Triggers

Clickable and action-triggering button components for invoking commands, menu, or asynchronous operations.

| Component | Description |
| --- | --- |
| `SyncfusionButton` | Standard click button with icon, primary / secondary styling, and toggle mode. |
| `SyncfusionDropDownButton` | Button whose click opens a menu of actions. |
| `SyncfusionSplitButton` | Primary action plus an attached dropdown of secondary actions. |
| `SyncfusionProgressButton` | Button that shows a spinner / progress fill while an async action runs. |
| `SyncfusionSpeedDial` | Floating action button that expands into a stack of related actions. |
| `SyncfusionButtonGroup` | Group of related buttons rendered as a single segmented control. |
| `SyncfusionFloatingActionButton` | Circular action button pinned to a corner of the surface. |

## Feedback & Overlay

Inline messaging and overlay components for surfacing loading, status, notifications, and contextual counts.

| Component | Description |
| --- | --- |
| `SyncfusionMessage` | Inline informational, warning, error, or success banner. |
| `SyncfusionToast` | Auto-dismissing notification toast with severity and actions. |
| `SyncfusionSpinner` | Indeterminate or determinate progress spinner overlay. |
| `SyncfusionSkeleton` | Placeholder shimmer for content that is still loading. |
| `SyncfusionBadge` | Numeric or text badge overlaid on a target element. |
| `SyncfusionDialog` | Modal or modeless dialog with header, content, and action buttons. |
| `SyncfusionTooltip` | Hover or focus tooltip with rich content and positioning. |
| `SyncfusionContextMenu` | Right-click menu with nested items, icons, and separators. |
| `SyncfusionProgressBar` | Determinate or indeterminate progress bar with labels and segments. |
| `SyncfusionPredefinedDialogs` | Built-in alert, confirm, and prompt dialogs. |

## Editors

Rich-content and inline editors for authoring formatted text, blocks, and quick field updates.

| Component | Description |
| --- | --- |
| `SyncfusionRichTextEditor` | WYSIWYG rich-text editor with toolbar, formatting, and paste-from-Word. |
| `SyncfusionBlockEditor` | Block-based content editor for structured rich content. |
| `SyncfusionInPlaceEditor` | Click-to-edit inline editor with built-in input modes. |
| `SyncfusionSignature` | Signature pad for drawing or typing a handwritten signature. |
| `SyncfusionImageEditor` | Image editor with crop, rotate, annotate, and filter tools. |

## Forms & File Handling

Components for building forms from schemas and for uploading and browsing files.

| Component | Description |
| --- | --- |
| `SyncfusionQueryBuilder` | Visual builder for complex filter and where-clause expressions. |
| `SyncfusionFormBuilder` | Drag-and-drop form designer that produces a JSON schema. |
| `SyncfusionFormRenderer` | Renders a form from a JSON schema with validation and data binding. |
| `SyncfusionUploader` | File upload with drag-and-drop, chunking, and progress. |
| `SyncfusionFileManager` | File explorer with a directory tree, grid, and upload / download. |

## Document Authoring & Review

Components for composing, viewing, and reviewing full documents and PDFs in the browser.

| Component | Description |
| --- | --- |
| `SyncfusionDocumentEditorContainer` | Full-featured Word-compatible document editor with ribbon, comments, track changes, and layout. |
| `SyncfusionPdfViewer` | PDF viewer with paging, search, zoom, and form filling. |

## Dropdowns & Pickers

Selection controls for picking one or many values from lists with search, grouping, and tagging support.

| Component | Description |
| --- | --- |
| `SyncfusionDropDownList` | Single-select dropdown with search, grouping, and templating. |
| `SyncfusionComboBox` | Editable, searchable, single-select combobox with autocomplete. |
| `SyncfusionMultiColumnComboBox` | Combobox whose dropdown shows multiple columns per row. |
| `SyncfusionMultiSelect` | Multi-value selection with chips, tagging, and search. |
| `SyncfusionDropDownTree` | Dropdown that opens a hierarchical tree for single or multi-select. |
| `SyncfusionAutoComplete` | Text input with a filtered suggestion list as the user types. |
| `SyncfusionMention` | Text input that triggers a suggestion list after a mention character. |

## File & Barcode

Generators for QR, Data Matrix, and 1D barcodes used for identification, tracking, and scanning workflows.

| Component | Description |
| --- | --- |
| `SyncfusionQRCode` | QR code generator with size, error-correction, and color options. |
| `SyncfusionDataMatrix` | Data Matrix (ECC200) 2D barcode generator. |
| `SyncfusionBarcodeGenerator` | 1D barcode generator — Code128, Code39, EAN, UPC, etc. |

## AI Components

Conversational and AI-assisted surfaces that render agent output and accept user prompts.

| Component | Description |
| --- | --- |
| `SyncfusionChatUI` | Chat surface with message bubbles, typing indicator, and composer. |
| `SyncfusionAIAssistView` | Assistant view with prompt suggestions, responses, and references. |

## Selection, Layout & Other Components

The following components do not fit into the preceding categories. They are grouped together to keep the page from breaking "every component has its own H2".

Miscellaneous selection, layout, container, and utility controls that complement the categories above.

| Component | Description |
| --- | --- |
| `SyncfusionRadioButton` | Mutually exclusive single-choice control with optional label. |
| `SyncfusionSwitch` | On / off toggle for boolean settings. |
| `SyncfusionCheckBox` | Tri-state boolean control for binary on / off choices. |
| `SyncfusionChipList` | Tag / pill list for selections, filters, or removable tokens. |
| `SyncfusionCard` | Container with header, body, and footer blocks for grouped content. |
| `SyncfusionRating` | Star / symbol rating input with precision and read-only mode. |
| `SyncfusionSpreadsheet` | Excel-like grid with formulas, cell formatting, sheets, named ranges, and selection. |
| `SyncfusionAvatar` | Initials / image / icon avatar with shape and size variants. |
| `SyncfusionSpeechToText` | Converts spoken audio to text with live transcription. |

## See also

- [Overview](./overview)
- [Getting Started](./getting-started)
- [AI Integration](./ai-integration)
- [A2UI v0.9 protocol](https://a2ui.org/specification/v0.9-a2ui/)
