---
layout: post
title: Kanban in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Kanban through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Kanban in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Kanban through natural-language prompts. The assistant uses the Kanban's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read cards, show or hide columns, open and close card dialogs, or add, update and delete cards and columns.

## Register the Kanban

Add the Kanban to the page. Then load its tools with `KanbanWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/kanban-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/kanban-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/kanban-cs1" %}

> The preview shows the Kanban. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role, so the AI assistant can add, update, move and delete cards. For a read-only user, return `roles: ['Reader']` instead. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Kanban provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getCards` | Returns Kanban card records, optionally of one column or swimlane. Returns full records; see [Protect data fields](../protect-data-fields). | No |
| `getCardById` | Returns one Kanban card record by its id. Returns full records; see [Protect data fields](../protect-data-fields). | No |
| `getSelectedCards` | Returns the ids of the selected Kanban cards. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `showColumn` | Shows a hidden Kanban column. | Yes |
| `hideColumn` | Hides a Kanban column. | Yes |
| `openDialog` | Opens the Kanban card dialog so the user can add or edit a card. | No |
| `closeDialog` | Closes the Kanban card dialog without saving. | No |

### Data editing tools

These tools change the Kanban's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addCard` | Creates new Kanban cards. | Yes | Yes |
| `updateCard` | Changes fields of existing Kanban cards found by id. | Yes | Yes |
| `deleteCard` | Deletes Kanban cards by id. | Yes | Yes |
| `addColumn` | Adds a Kanban column at a 0-based index. | No | Yes |
| `deleteColumn` | Removes the Kanban column at a 0-based index. | No | Yes |

## Enable additional tools

The following tools are disabled by default: `getCards`, `getCardById`, `openDialog`, `closeDialog`, `addColumn`, `deleteColumn`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Kanban should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Kanban permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `kanban.cards.create` | Add cards. | `addCard` |
| `kanban.cards.delete` | Delete cards. | `deleteCard` |
| `kanban.cards.read` | Read the cards. | `getCards`, `getCardById`, `getSelectedCards` |
| `kanban.cards.update` | Change the cards. | `updateCard` |
| `kanban.columns.create` | Add columns. | `addColumn` |
| `kanban.columns.delete` | Delete columns. | `deleteColumn` |
| `kanban.dialog.update` | Open and close dialogs. | `openDialog`, `closeDialog` |
| `kanban.view.update` | Change the view. | `showColumn`, `hideColumn` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getCards`: Returns Kanban card records, optionally of one column or swimlane. Disabled by default.
* `showColumn`: Shows a hidden Kanban column.
* `addCard`: Creates new Kanban cards.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Kanban tools appear:** Call `WebMcp.Inject(KanbanWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Kanban feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Scheduler](./scheduler)
* [Pivot Table](./pivot-table)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
