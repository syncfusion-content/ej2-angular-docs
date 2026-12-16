---
layout: post
title: Create a wizard form in Angular Form Renderer | Syncfusion
description: Learn how to create a multi-page wizard form with page navigation, progress, thank-you page, and restart behavior in Angular Form Renderer.
platform: ej2-angular
control: Form Renderer
documentation: ug
domainurl: ##DomainURL##
---

# Create a wizard form in Angular Form Renderer

A wizard form divides a form into multiple pages. It is useful when a form contains many fields or when the process should guide users through a sequence of steps.

In wizard mode, the Form Renderer supports the following features:

* Displays one page at a time.
* Provides **Previous** and **Next** buttons for page navigation.
* Validates the current page before proceeding to the next page.
* Displays a **Submit** button on the final page.
* Supports an optional progress bar and thank-you page.
* Provides an optional **Restart** button after successful form submission.

## Before creating the schema, identify the configuration that the wizard needs:

| Configuration | Purpose |
|---|---|
| Pages | Divide the form into logical steps and organize fields within each step. |
| Page titles and subtitles | Explain the purpose of each wizard step. |
| Navigation labels and styles | Customize the Previous and Next actions. |
| Field validation | Validate fields before the wizard moves to the next page. |
| Progress bar | Show the user's position in a multi-page wizard. |
| Thank-you page | Display a completion message after successful submission. |
| Restart button | Allow users to complete the wizard again. |

## Create the wizard schema

The form schema uses `properties` to define form fields, `layout` to define page nodes and field references, and `settings` to configure form-wide wizard behavior. The `layout` array must begin with page nodes, each containing a `children` array that references the fields defined in `properties`.

### Configure the wizard pages

Each page node defines one step in the wizard.

| Property | Purpose |
|---|---|
| `id` | Unique page identifier. |
| `name` | Programmatic page name. |
| `label` | Page label used for identification. |
| `pageTitle` | Heading displayed at the top of the page. |
| `pageSubtitle` | Supporting text displayed below the page title. |
| `hidePageHeader` | Hides the page title and subtitle when set to `true`. |
| `previousButtonText` | Sets the Previous button label. |
| `nextButtonText` | Sets the Next button label. |
| `previousButtonStyle` | Sets the Previous button style. |
| `nextButtonStyle` | Sets the Next button style. |
| `position` | Aligns the navigation buttons. |
| `children` | Contains fields and layout nodes shown on the page. |

Use `children` to place fields and layout containers on the page. A field is referenced by setting `type` to `field` and using the matching `propertyId`.

### Configure wizard settings

The `settings` object controls the wizard behavior.

| Setting | Purpose |
|---|---|
| `formType` | Set to `wizard` to enable page-based form rendering. |
| `showProgressbar` | Displays a progress indicator when the wizard has multiple pages. |
| `progressbarPosition` | Places the progress indicator at `Top` or `Bottom`. |
| `showThankYouPage` | Displays a completion page after successful submission. |
| `thankYouPageContent` | Defines the HTML content shown on the thank-you page. |
| `showRestartButton` | Adds a restart button to the thank-you page. |
| `restartButton` | Configures the restart button label and style. |

The first page is displayed when the wizard is rendered. The Form Renderer adds the Previous and Next buttons automatically.

### Validation behavior for multi-page wizard forms

Fields on each page support standard validation properties. The Form Renderer validates the current page before allowing users to proceed to the next page. This validation behavior applies to navigation through both the **Next** button and the progress bar.

### Schema example

The form schema for multi-page wizard forms must be configured as follows:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/form-renderer/create-wizard-form-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/form-renderer/create-wizard-form-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

![Wizard form in Form Renderer](../images/paging.gif)
