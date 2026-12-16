---
layout: post
title: Dialog in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Dialog through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Dialog in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Dialog through natural-language prompts. The assistant uses the Dialog's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the dialog's state and content, show or hide it, or click one of its buttons.

## Step 1: Register the Dialog

Add the Dialog to the page. Then load its tools with `DialogWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/dialog-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/dialog-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/dialog-cs1" %}

> The preview shows the Dialog. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Dialog provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getDialogState` | Returns the Dialog state: whether it is open or modal, its size and position, and its footer buttons. | Yes |
| `getDialogContent` | Returns the Dialog header and content as plain text. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `showDialog` | Opens the Dialog and optionally displays it in full-screen mode. | Yes |
| `hideDialog` | Closes the Dialog. | Yes |

### Data editing tools

These tools change the Dialog's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `clickDialogButton` | Clicks a Dialog footer button by its 0-based index. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Dialog permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `dialog.buttons.invoke` | Invoke buttons. | `clickDialogButton` |
| `dialog.content.read` | Read the content. | `getDialogContent` |
| `dialog.state.read` | Read the state. | `getDialogState` |
| `dialog.visibility.update` | Change the visibility. | `showDialog`, `hideDialog` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getDialogState`: Returns the Dialog state: whether it is open or modal, its size and position, and its footer buttons.
* `showDialog`: Opens the Dialog and optionally displays it in full-screen mode.
* `clickDialogButton`: Clicks a Dialog footer button by its 0-based index.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Dialog tools appear:** Call `WebMcp.Inject(DialogWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Dialog feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Ribbon](./ribbon)
* [Switch](./switch)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
