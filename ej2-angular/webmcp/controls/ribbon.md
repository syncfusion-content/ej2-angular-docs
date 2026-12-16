---
layout: post
title: Ribbon in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Ribbon through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Ribbon through natural-language prompts. The assistant uses the Ribbon's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to list tabs and groups, select, show, hide and enable tabs, or add and remove groups and items.

## Step 1: Register the Ribbon

Add the Ribbon to the page. Then load its tools with `RibbonWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/ribbon-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/ribbon-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/ribbon-cs1" %}

> The preview shows the Ribbon. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Ribbon provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `listTabs` | Lists the tabs of the Ribbon with their ids, headers and positions, and which one is selected. | Yes |
| `listGroups` | Lists the groups of the Ribbon with their ids, headers and the id of the tab that holds them. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `selectTab` | Selects a Ribbon tab, given by its id or its header. | Yes |
| `showTab` | Shows a hidden Ribbon tab, given by its id or its header. | Yes |
| `hideTab` | Hides a Ribbon tab, given by its id or its header. | Yes |
| `enableTab` | Enables a disabled Ribbon tab, given by its id or its header. | Yes |
| `disableTab` | Disables a Ribbon tab, given by its id or its header. | Yes |
| `showGroup` | Shows a hidden Ribbon group, given by its id or its header. | Yes |
| `hideGroup` | Hides a Ribbon group, given by its id or its header. | Yes |
| `enableGroup` | Enables a disabled Ribbon group, given by its id or its header. | Yes |
| `disableGroup` | Disables a Ribbon group, given by its id or its header. | Yes |
| `showLauncherIcon` | Shows or hides the launcher icon of a Ribbon group, given by its id or its header. | Yes |
| `switchLayout` | Switches the Ribbon between the Classic and the Simplified layout. | Yes |
| `toggleMinimize` | Minimizes the Ribbon to its tab headers, or expands it again. | Yes |

### Data editing tools

These tools change the Ribbon's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addGroup` | Adds a group to a Ribbon tab, at the end or next to a group of that tab. | Yes | Yes |
| `removeGroup` | Removes a Ribbon group and its items, given by its id or its header. | Yes | Yes |
| `addItem` | Adds a Button, CheckBox, DropDown or SplitButton item to a Ribbon group, at the end or next to an item of that group. | Yes | Yes |
| `removeItem` | Removes a Ribbon item, given by its id or its label. | Yes | Yes |
| `updateItem` | Changes the label or the icon class of a Button, CheckBox, DropDown or SplitButton item of the Ribbon, given by its id or its label, optionally within a tab and a group. | Yes | Yes |
| `updateButton` | Changes the text, icon class, toggle or primary state of a Ribbon Button item, given by its id or its label. | Yes | Yes |
| `updateDropDown` | Changes the text, icon class or menu items of a Ribbon DropDown item, given by its id or its label. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Ribbon permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `ribbon.groups.create` | Add groups. | `addGroup` |
| `ribbon.groups.delete` | Delete groups. | `removeGroup` |
| `ribbon.groups.read` | Read the groups. | `listGroups` |
| `ribbon.groups.update` | Change the groups. | `showGroup`, `hideGroup`, `enableGroup`, `disableGroup`, `showLauncherIcon` |
| `ribbon.items.create` | Add items. | `addItem` |
| `ribbon.items.delete` | Delete items. | `removeItem` |
| `ribbon.items.update` | Change the items. | `updateItem`, `updateButton`, `updateDropDown` |
| `ribbon.tabs.read` | Read the tabs. | `listTabs` |
| `ribbon.tabs.update` | Change the tabs. | `showTab`, `hideTab`, `enableTab`, `disableTab` |
| `ribbon.view.update` | Change the view. | `selectTab`, `switchLayout`, `toggleMinimize` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `listTabs`: Lists the tabs of the Ribbon with their ids, headers and positions, and which one is selected.
* `selectTab`: Selects a Ribbon tab, given by its id or its header.
* `addGroup`: Adds a group to a Ribbon tab, at the end or next to a group of that tab.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Ribbon tools appear:** Call `WebMcp.Inject(RibbonWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Ribbon feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Diagram](./diagram)
* [Dialog](./dialog)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
