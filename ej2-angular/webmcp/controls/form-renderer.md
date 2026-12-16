---
layout: post
title: Form Renderer in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Form Renderer through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Form Renderer in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Form Renderer through natural-language prompts. The assistant uses the Form Renderer's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the form's schema, data, validation errors and visible fields, move between pages, validate fields, set field values, reset the form, or send it.

## Step 1: Register the Form Renderer

Add the Form Renderer to the page. Then load its tools with `FormRendererWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/form-renderer-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/form-renderer-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/form-renderer-cs1" %}

> The preview shows the Form Renderer. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Form Renderer provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSchema` | Returns the FormRenderer field definitions: name, label, type, required, readOnly and choice options. | Yes |
| `getFormData` | Returns the current FormRenderer field values, keyed by field name. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getValidationErrors` | Returns the current FormRenderer validation errors, one per field. | Yes |
| `getVisibleFields` | Returns the names of the fields the FormRenderer currently shows. | Yes |
| `getHiddenFields` | Returns the names of the fields the FormRenderer currently hides by visibility rules. | Yes |
| `getCurrentPageIndex` | Returns the zero-based index of the active FormRenderer wizard page, or -1 outside wizard mode. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `gotoPage` | Shows a visible FormRenderer wizard page by its zero-based index. | Yes |
| `validate` | Validates every FormRenderer field, shows the errors and reports whether the form is valid. | Yes |
| `validateField` | Validates one FormRenderer field by name, shows its error and reports whether it is valid. | Yes |

### Data editing tools

These tools change the Form Renderer's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setFieldValue` | Sets the value of one writable FormRenderer field by name. | Yes | Yes |
| `setFormData` | Sets the values of several writable FormRenderer fields, given as field and value pairs. | Yes | Yes |
| `resetForm` | Resets every FormRenderer field to its initial value. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `sendForm` | Submits the FormRenderer form through its submit event and reports whether it was valid. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Form Renderer permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `formRenderer.data.read` | Read data. | `getFormData` |
| `formRenderer.data.reset` | Reset data. | `resetForm` |
| `formRenderer.data.update` | Change data. | `setFieldValue`, `setFormData` |
| `formRenderer.fields.read` | Read fields. | `getVisibleFields`, `getHiddenFields` |
| `formRenderer.form.submit` | Submit form. | `sendForm` |
| `formRenderer.pages.read` | Read pages. | `getCurrentPageIndex` |
| `formRenderer.pages.update` | Change pages. | `gotoPage` |
| `formRenderer.schema.read` | Read schema. | `getSchema` |
| `formRenderer.validation.read` | Read validation. | `getValidationErrors` |
| `formRenderer.validation.run` | Run validation. | `validate`, `validateField` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getSchema`: Returns the FormRenderer field definitions: name, label, type, required, readOnly and choice options.
* `gotoPage`: Shows a visible FormRenderer wizard page by its zero-based index.
* `setFieldValue`: Sets the value of one writable FormRenderer field by name.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Form Renderer tools appear:** Call `WebMcp.Inject(FormRendererWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Form Renderer feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Form Builder](./form-builder)
* [DOCX Editor](./docx-editor)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
