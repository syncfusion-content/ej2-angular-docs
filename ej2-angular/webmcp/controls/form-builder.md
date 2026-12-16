---
layout: post
title: Form Builder in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Form Builder through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Form Builder in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Form Builder through natural-language prompts. The assistant uses the Form Builder's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read and validate the form schema, select fields, open the preview, edit form or code view, or add, remove and replace fields.

## Step 1: Register the Form Builder

Add the Form Builder to the page. Then load its tools with `FormBuilderWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/form-builder-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/form-builder-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/form-builder-cs1" %}

> The preview shows the Form Builder. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Form Builder provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSchema` | Returns the FormBuilder form schema {version, properties, layout, settings}. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `validate` | Validates every FormBuilder preview value and shows the messages. | Yes |
| `validateField` | Validates one FormBuilder preview value by field name. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `selectField` | Selects the FormBuilder field with the given name in the editor and opens its properties. | Yes |
| `openPreview` | Shows the FormBuilder form preview, where values can be entered and validated. | Yes |
| `openEditForm` | Shows the FormBuilder design editor. | Yes |
| `openCodeView` | Shows the FormBuilder JSON code view of the form. | No |
| `setFormData` | Sets several FormBuilder preview values, given as {fieldName, value} pairs. | Yes |
| `setFieldValue` | Sets one FormBuilder preview value by field name. | Yes |

### Data editing tools

These tools change the Form Builder's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setSchema` | Replaces the whole FormBuilder form with a schema given as JSON text, after approval. | Yes | Yes |
| `clearCanvasFields` | Removes every field from the FormBuilder form, after approval. | Yes | Yes |
| `addField` | Adds one field of an available type to the FormBuilder form, after approval: at the end, or above or below the field named by referenceFieldName. | Yes | Yes |
| `removeField` | Removes the FormBuilder field with the given name, after approval. | Yes | Yes |
| `moveField` | Moves a FormBuilder field before or after another field, both given by name, after approval. | Yes | Yes |

## Enable additional tools

The following tools are disabled by default: `openCodeView`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Form Builder should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Form Builder permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `formBuilder.fields.create` | Add fields. | `addField` |
| `formBuilder.fields.delete` | Delete fields. | `clearCanvasFields`, `removeField` |
| `formBuilder.fields.update` | Change fields. | `moveField` |
| `formBuilder.preview.read` | Read preview. | `validate`, `validateField` |
| `formBuilder.preview.update` | Change preview. | `setFormData`, `setFieldValue` |
| `formBuilder.schema.read` | Read schema. | `getSchema` |
| `formBuilder.schema.update` | Change schema. | `setSchema` |
| `formBuilder.view.update` | Change the view. | `selectField`, `openPreview`, `openEditForm`, `openCodeView` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getSchema`: Returns the FormBuilder form schema {version, properties, layout, settings}.
* `selectField`: Selects the FormBuilder field with the given name in the editor and opens its properties.
* `setSchema`: Replaces the whole FormBuilder form with a schema given as JSON text, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Form Builder tools appear:** Call `WebMcp.Inject(FormBuilderWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Form Builder feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [File Manager](./file-manager)
* [Form Renderer](./form-renderer)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
