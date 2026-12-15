---
layout: post
title: Form Settings Panel in Angular Form Builder control | Syncfusion
description: Learn how to use the Form Settings Panel in the Angular Form Builder control to customize the global settings for a form.
platform: ej2-angular
control: Form Settings
documentation: ug
domainurl: ##DomainURL##
---

# Form Settings Panel in Angular Form Builder component

The **Form Settings Panel** appears in the right pane of the Form Builder whenever no field is selected on the design canvas — for example, when the canvas is empty or only contains the default Submit button. It lets you configure settings that apply to the entire form.

Some settings, like Hide Label, Size, and Float Label Type, affect every component on the form at once. When you change these, the design canvas updates immediately to reflect your choices. If you have set custom values for individual components, those will remain unchanged.

![Form Settings Panel in Form Builder](./images/form-builder-form-settings.png)

## Properties tab

### Title

**Title** — The name of your form. This is used as the default file name when you export the form and as the collection name for preview submissions. If you don’t set a name, the default is "Untitled Form". The form name can also be modified at the toolbar at the top of the control.

### Width

**Width** — Controls how wide your form appears. You can enter any valid CSS width value, such as `100%`, `500px`, or `80vw`. The default is `500px`.

## Layout tab

The **Layout** tab lets you adjust appearance settings that affect all fields on your form at once.

The properties, like **Hide Label**, **Size**, and **Float Label Type**, affect every component on the form at once. When you change these, the design canvas updates immediately to reflect your choices. If you have these properties for individual components, those will remain unchanged.

### Hide Label

When enabled, all field labels are hidden and only the input elements are shown. You can still show labels for specific fields by changing their individual settings.

### Size

Sets the overall size of form elements. Choose from **Default**, **Small**, or **Bigger** to make all fields and controls larger or smaller. The default is **Default**.

### Float Label Type

**Float Label Type** — Controls how field labels appear when you interact with input fields. This property applies to all supported components (like TextBox, TextArea, Numeric TextBox, DropDown List, etc.).

| Option | Behavior |
|---|---|
| Never | The label never floats; it stays in its normal position. |
| Always | The label is always shown as a floating placeholder inside the input. |
| Auto | The label floats only when the field is focused or has a value. |

## Validation tab

The **Validation** tab controls how validation messages are displayed for fields in the form. It applies to the form as a whole, while individual field validation rules are configured in the [Property Panel](./property-panel).

The validation settings are useful when a form needs a consistent error presentation. For example, a compact form can use inline descriptions, while a form with limited space can use tooltips.

### Mode

The **Mode** property selects how validation messages are presented.

| Mode | Behavior |
|---|---|
| Description | Displays the validation message below or above the field as inline description text. |
| Tooltip | Displays the validation message in a tooltip associated with the field. |

The default mode is **Description**.

### Description position

When **Mode** is **Description**, the **Description Position** property controls where the message appears relative to the field.

| Position | Behavior |
|---|---|
| Bottom | Displays the validation message below the field. |
| Top | Displays the validation message above the field. |

Use **Bottom** for the standard form layout. Use **Top** when the form layout or surrounding content makes an above-field message easier to read.

### Tooltip position

When **Mode** is **Tooltip**, the **Tooltip Position** property controls where the tooltip appears relative to the field.

The available positions are:

- TopLeft
- TopCenter
- TopRight
- BottomLeft
- BottomCenter
- BottomRight
- LeftTop
- LeftCenter
- LeftBottom
- RightTop
- RightCenter
- RightBottom

## Page tab

The **Page** tab contains settings for forms that use page-based or wizard layouts. These settings control the progress indicator, thank-you page, and restart behavior after submission.

The page settings are applied to the form as a whole. They are most useful for a form with multiple pages that guides users through a sequence of steps.

### Show progress bar

The **Show Progress Bar** switch displays a progress indicator for a wizard form with multiple pages.

When enabled, use **Progress Bar Position** to place the indicator at the **Top** or **Bottom** of the wizard.

| Position | Behavior |
|---|---|
| Top | Displays the progress indicator above the wizard content. |
| Bottom | Displays the progress indicator below the wizard content. |

The progress bar is shown only when the form contains multiple wizard pages.

### Show thank-you page

The **Show Thank-you Page** switch displays a completion screen after a successful wizard submission.

When enabled, **Thank You Page Content** becomes available. Enter HTML content to customize the completion message, such as a heading, paragraph, or other static content.

### Show restart button

The **Show Restart Button** switch adds a restart button to the thank-you page. Selecting the restart button resets the wizard so users can complete the form again.
