---
layout: post
title: Design Toolbar in Angular Form Builder control | Syncfusion
description: Learn how to configure the design toolbar, add pages, and perform undo and redo in the Angular Form Builder control.
platform: ej2-angular
control: Design Toolbar
documentation: ug
domainurl: ##DomainURL##
---

# Design Toolbar in Angular Form Builder component

The design toolbar is displayed at the bottom center of the design canvas and provides quick access to commonly used design actions, such as add page, undo, redo, and other form-building actions.

![Form Builder design toolbar](./images/form-builder.png)

## Toolbar actions

The actions shown in the toolbar depend on the current view and form state.

| Command | Purpose |
|---|---|
| Undo `Ctrl+Z` | Reverts the most recent supported schema change. |
| Redo `Ctrl+Y` | Reapplies a reverted schema change. |
| Copy code | Copies the generated form schema. |
| Reset form | Restores the default form schema. |
| Add page | Converts the form to page layout or adds another page. |
| Go to page | Navigates directly to the selected page. |
| Collapse or expand all pages | Changes the visibility of all page contents. |
| Build | Opens the visual design canvas. |
| JSON | Opens JSON view of the current form schema. |
| Preview | Opens the runtime preview. |

The toolbar updates when the form state changes. For example, undo and redo buttons are disabled when no corresponding history action is available.

## Form page

Form page organizes a form into pages and supports wizard-style form design. It is useful when a form contains many fields or when the author wants to divide a process into logical steps.

The page layout is created by adding a page from the design toolbar. Each page can contain fields and layout components. Drag fields between pages to reorganize the form.

Use a page to group fields that belong to one step, such as:

- Account details.
- Contact information.
- Billing details.
- Review and confirmation.

Page labels and titles can be edited on the canvas or configured through the property panel.

When the **Add Page** button is clicked for the first time, the **Go to Page** and **Collapse or Expand All Pages** buttons become visible, making it easier to design multi-page wizard forms.

![Form Builder paging](./images/form-builder-paging.png)

> See the topic [Page Tab](./form-settings#page-tab) topic for more information about form page-related options.

## Toolbar positioning

Use `designToolbarSettings` to configure the design toolbar's orientation and position. The toolbar supports `horizontal` and `vertical` orientations and can be positioned at any of the six supported locations on the design canvas.

**Position**: `TopCenter`, `BottomCenter`, `TopLeft`, `TopRight`, `BottomLeft`, and `BottomRight`.
**Orientation**: `Horizontal` and `Vertical`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/form-builder/design-toolbar-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/form-builder/design-toolbar-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

![Form Builder Design toolbar](./images/form-builder-design-toolbar.png)
