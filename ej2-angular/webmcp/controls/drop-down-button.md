---
layout: post
title: DropDownButton in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular DropDownButton through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# DropDownButton in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular DropDownButton through natural-language prompts. The assistant uses the DropDownButton's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the button state and its menu items, or open and close the menu.

## Register the DropDownButton

Add the DropDownButton to the page. Then load its tools with `DropDownButtonWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/drop-down-button-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/drop-down-button-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/drop-down-button-cs1" %}

> The preview shows the DropDownButton. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role. |
| `rolePermissions` | Lists what each role may do. See [Permissions](#permissions). |

## Tools

The DropDownButton provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getDropDownButtonState` | Returns the label of the DropDownButton, whether it is disabled, whether its menu is open, how many items the menu has and whether the menu shows custom content instead of items. | Yes |
| `getDropDownButtonItems` | Lists the menu items of the DropDownButton in order: id, text, whether each is disabled, a separator or a link. When the menu shows custom content instead of items, it lists none and hasCustomContent is true. Long menus come in pages: pass the returned cursor to read the next one. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `openDropDownButtonPopup` | Opens the menu of the DropDownButton so the user can see its items, and returns whether it is open. | Yes |
| `closeDropDownButtonPopup` | Closes the menu of the DropDownButton, and returns whether it is still open. | Yes |
| `focusDropDownButton` | Moves the keyboard focus to the DropDownButton. | No |

## Enable additional tools

The following tool is disabled by default: `focusDropDownButton`.

To enable it, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the DropDownButton should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the DropDownButton permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `dropdownbutton.focus.update` | Move the focus. | `focusDropDownButton` |
| `dropdownbutton.items.read` | Read the items. | `getDropDownButtonItems` |
| `dropdownbutton.popup.close` | Close the menu. | `closeDropDownButtonPopup` |
| `dropdownbutton.popup.open` | Open the menu. | `openDropDownButtonPopup` |
| `dropdownbutton.state.read` | Read the state. | `getDropDownButtonState` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getDropDownButtonItems`: Lists the menu items of the DropDownButton in order: id, text, whether each is disabled, a separator or a link.
* `openDropDownButtonPopup`: Opens the menu of the DropDownButton so the user can see its items, and returns whether it is open.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give each role only the permissions it needs.

## Troubleshooting

**No DropDownButton tools appear:** Call `WebMcp.Inject(DropDownButtonWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that DropDownButton feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

## See also

* [Switch](./switch)
* [Ribbon](./ribbon)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
