---
layout: post
title: NumericTextBox in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular NumericTextBox through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# NumericTextBox in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular NumericTextBox through natural-language prompts. The assistant uses the NumericTextBox's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the value and settings, set, increase, decrease or clear the value, or change its range and format.

## Register the NumericTextBox

Add the NumericTextBox to the page. Then load its tools with `NumericTextBoxWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/numerictextbox-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/numerictextbox-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/numerictextbox-cs1" %}

> The preview shows the NumericTextBox. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `fields` | Lets the AI assistant see the value. Without it, `getNumericState` returns only the settings. See [Protect data fields](../protect-data-fields). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The NumericTextBox provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getNumericState` | Returns the NumericTextBox value and its settings: range, step, number format, decimals, currency, and whether it is enabled, read-only, strict and shows its spin and clear buttons. | Yes |

### Data editing tools

These tools change the NumericTextBox's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setNumericValue` | Sets the NumericTextBox value. With strictMode on, the NumericTextBox keeps it within min and max. Pass null to clear the value. | Yes | Yes |
| `incrementValue` | Increases the NumericTextBox value by step, or by the NumericTextBox step when step is left out. | Yes | Yes |
| `decrementValue` | Decreases the NumericTextBox value by step, or by the NumericTextBox step when step is left out. | Yes | Yes |
| `clearValue` | Clears the NumericTextBox value (sets it to null). | Yes | Yes |
| `updateRange` | Changes the NumericTextBox minimum, maximum or step. With strictMode on, the NumericTextBox moves its value into the new range. Give at least one. | Yes | Yes |
| `updateFormat` | Changes how the NumericTextBox shows its value: the number format, the decimal places (which round the value) or the currency. Give at least one. | Yes | Yes |
| `updateState` | Disables the NumericTextBox, makes it read-only, or shows or hides its spin and clear buttons. Only the app can enable it again or make it editable. Give at least one. | No | Yes |

## Enable additional tools

The following tool is disabled by default: `updateState`.

To enable it, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the NumericTextBox should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the NumericTextBox permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `numerictextbox.settings.update` | Change the settings. | `updateRange`, `updateFormat`, `updateState` |
| `numerictextbox.value.read` | Read the value. | `getNumericState` |
| `numerictextbox.value.update` | Change the value. | `setNumericValue`, `incrementValue`, `decrementValue`, `clearValue` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getNumericState`: Returns the NumericTextBox value and its settings: range, step, number format, decimals, currency, and whether it is enabled, read-only, strict and shows its spin and clear buttons.
* `setNumericValue`: Sets the NumericTextBox value.
* `updateRange`: Changes the NumericTextBox minimum, maximum or step.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No NumericTextBox tools appear:** Call `WebMcp.Inject(NumericTextBoxWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that NumericTextBox feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [AutoComplete](./auto-complete)
* [Switch](./switch)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
