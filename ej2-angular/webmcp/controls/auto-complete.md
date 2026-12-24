---
layout: post
title: AutoComplete in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular AutoComplete through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# AutoComplete in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular AutoComplete through natural-language prompts. The assistant uses the AutoComplete's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the value and the suggestions, set or clear the value, add, enable or disable suggestion items, or change settings.

## Register the AutoComplete

Add the AutoComplete to the page. Then load its tools with `AutoCompleteWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/auto-complete-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/auto-complete-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/auto-complete-cs1" %}

> The preview shows the AutoComplete. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `fields` | Lets the AI assistant see these item fields. See [Protect data fields](../protect-data-fields). |
| `allowRawDataRead` | Lets the AI assistant use the tools that return full records. Use it only when the data is not sensitive. |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The AutoComplete provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getValue` | Returns the AutoComplete value and text, with the index of the matching item in listSuggestions (null for free text), or nulls when it is empty. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `listSuggestions` | Lists the AutoComplete items in data order with their index, disabled state, value and text, and the total count. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getState` | Returns whether the AutoComplete is enabled, read-only and has its popup open. | Yes |
| `getProperties` | Returns the AutoComplete settings that updateProperties can change. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `closePopup` | Closes the AutoComplete suggestion popup. | No |
| `updateProperties` | Changes AutoComplete settings, such as placeholder, filterType or suggestionCount. Every value is checked before any changes. | No |

### Data editing tools

These tools change the AutoComplete's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setValue` | Sets the AutoComplete value to any text. Text that equals an item value (see listSuggestions) selects that item. | Yes | Yes |
| `clearValue` | Clears the AutoComplete value. | Yes | Yes |
| `setEnabled` | Enables or disables the AutoComplete. | No | Yes |
| `setReadOnly` | Makes the AutoComplete read-only or editable. | No | Yes |
| `disableItem` | Disables AutoComplete suggestion items so they can't be picked. Give value or values. A value held by a disabled item is cleared. Needs fields.disabled mapped. | Yes | Yes |
| `enableItem` | Enables disabled AutoComplete suggestion items. Give value or values. Needs fields.disabled mapped. | Yes | Yes |
| `addItems` | Adds suggestion items to the AutoComplete, each with a value and a text, at the end or at index. | Yes | Yes |

## Enable additional tools

The following tools are disabled by default: `closePopup`, `setEnabled`, `setReadOnly`, `updateProperties`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the AutoComplete should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the AutoComplete permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `autocomplete.items.create` | Add items. | `addItems` |
| `autocomplete.items.read` | Read the items. | `listSuggestions` |
| `autocomplete.items.update` | Change the items. | `disableItem`, `enableItem` |
| `autocomplete.settings.read` | Read the settings. | `getProperties` |
| `autocomplete.settings.update` | Change the settings. | `updateProperties` |
| `autocomplete.state.read` | Read the state. | `getState` |
| `autocomplete.state.update` | Change the state. | `setEnabled`, `setReadOnly` |
| `autocomplete.value.delete` | Clear the value. | `clearValue` |
| `autocomplete.value.read` | Read the value. | `getValue` |
| `autocomplete.value.update` | Change the value. | `setValue` |
| `autocomplete.view.update` | Change the view. | `closePopup` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `listSuggestions`: Lists the AutoComplete items in data order with their index, disabled state, value and text, and the total count.
* `updateProperties`: Changes AutoComplete settings, such as placeholder, filterType or suggestionCount. Disabled by default.
* `setValue`: Sets the AutoComplete value to any text.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No AutoComplete tools appear:** Call `WebMcp.Inject(AutoCompleteWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that AutoComplete feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [NumericTextBox](./numerictextbox)
* [DropDownButton](./drop-down-button)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
