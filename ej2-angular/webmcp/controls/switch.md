---
layout: post
title: Switch in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Switch through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Switch in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Switch through natural-language prompts. The assistant uses the Switch's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the switch state, change its labels, turn it on or off, or enable and disable it.

## Step 1: Register the Switch

Add the Switch to the page. Then load its tools with `SwitchWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/switch-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/switch-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/switch-cs1" %}

> The preview shows the Switch. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Switch provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSwitchState` | Returns whether the Switch is on and disabled, its on and off labels, and its form value and name. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `setSwitchLabels` | Changes the text the Switch shows when on and when off. | No |

### Data editing tools

These tools change the Switch's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setSwitchChecked` | Turns the Switch on or off the way a user click does, so the app can still refuse the change. | Yes | Yes |
| `toggleSwitch` | Toggles the Switch the way a user click does, so the app can still refuse the change. | Yes | Yes |
| `setSwitchEnabled` | Enables or disables the Switch. | No | Yes |

## Enable additional tools

The following tools are disabled by default: `setSwitchLabels`, `setSwitchEnabled`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Switch should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Switch permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `switch.labels.update` | Change the labels. | `setSwitchLabels` |
| `switch.settings.update` | Change the settings. | `setSwitchEnabled` |
| `switch.state.read` | Read the state. | `getSwitchState` |
| `switch.state.update` | Change the state. | `setSwitchChecked`, `toggleSwitch` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getSwitchState`: Returns whether the Switch is on and disabled, its on and off labels, and its form value and name.
* `setSwitchLabels`: Changes the text the Switch shows when on and when off. Disabled by default.
* `setSwitchChecked`: Turns the Switch on or off the way a user click does, so the app can still refuse the change.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Switch tools appear:** Call `WebMcp.Inject(SwitchWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Switch feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Dialog](./dialog)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
