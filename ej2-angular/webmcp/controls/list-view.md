---
layout: post
title: ListView in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular ListView through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# ListView in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular ListView through natural-language prompts. The assistant uses the ListView's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read items, select or check them, show, hide, enable or disable them, sort the list, or go back to the parent list.

## Register the ListView

Add the ListView to the page. Then load its tools with `ListViewWebMcp` and register it with `WebMcp.register` in its `actionComplete` event.

> Do not use the `ejsWebMcp` directive for this component. The directive waits for the `created` event, which the ListView does not have, so register it in the `actionComplete` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/list-view-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/list-view-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/list-view-cs1" %}

> The preview shows the ListView. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role. |
| `rolePermissions` | Lists what each role may do. See [Permissions](#permissions). |
| `fields` | Lets the AI assistant see these item fields. See [Protect data fields](../protect-data-fields). |
| `allowRawDataRead` | Lets the AI assistant use the tools that return full records. Use it only when the data is not sensitive. |

## Tools

The ListView provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSelectedItems` | Returns the selected or checked ListView items as records. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getCurrentViewItems` | Returns the ListView items shown at the current level as records. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `findItem` | Returns one ListView item by id, at any level. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getFieldSettings` | Returns the ListView field mapping: which data field holds the id, text, children and more. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `selectItem` | Selects one ListView item by id; with checkboxes it checks the item, without them an item with children opens its child list. Selecting a selected item keeps it selected. | Yes |
| `selectMultipleItems` | Selects several ListView items by id; with checkboxes it checks them. | Yes |
| `unselectItem` | Clears the selection of one ListView item by id. Without an id it clears every selected item; with checkboxes it also unchecks them. | Yes |
| `checkItem` | Checks one ListView item by id; the ListView must show checkboxes. | Yes |
| `uncheckItem` | Unchecks one ListView item by id; the ListView must show checkboxes. | Yes |
| `checkAllItems` | Checks every ListView item; the ListView must show checkboxes. | Yes |
| `uncheckAllItems` | Unchecks every ListView item; the ListView must show checkboxes. | Yes |
| `back` | Returns a nested ListView to its parent list. At the top level it changes nothing. | Yes |
| `showItem` | Shows a hidden ListView item by id and returns its visibility. | Yes |
| `hideItem` | Hides a ListView item by id and returns its visibility; the record is kept and showItem shows it again. | Yes |
| `enableItem` | Enables a disabled ListView item by id and returns its state. | Yes |
| `disableItem` | Disables a ListView item by id, so the user cannot select it, and returns its state. | Yes |
| `setSortOrder` | Sorts the ListView items by their sort field (fields.sortBy, or the text field): None, Ascending or Descending. A grouped ListView sorts within each group. | Yes |
| `refreshItemHeight` | Recalculates the item height of a virtualized ListView. | No |

## Enable additional tools

The following tool is disabled by default: `refreshItemHeight`.

To enable it, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the ListView should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the ListView permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `listview.fields.read` | Read the field mapping. | `getFieldSettings` |
| `listview.items.read` | Read the items. | `getCurrentViewItems`, `findItem` |
| `listview.selection.read` | Read the selection. | `getSelectedItems` |
| `listview.selection.update` | Change the selection. | `selectItem`, `selectMultipleItems`, `unselectItem`, `checkItem`, `uncheckItem`, `checkAllItems`, `uncheckAllItems` |
| `listview.view.update` | Change the view. | `back`, `showItem`, `hideItem`, `enableItem`, `disableItem`, `setSortOrder`, `refreshItemHeight` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getCurrentViewItems`: Returns the ListView items shown at the current level as records.
* `checkItem`: Checks one ListView item by id; the ListView must show checkboxes.
* `setSortOrder`: Sorts the ListView items by their sort field (fields.sortBy, or the text field): None, Ascending or Descending.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give each role only the permissions it needs.

## Troubleshooting

**No ListView tools appear:** Call `WebMcp.Inject(ListViewWebMcp)` before the component renders, and register the ListView in its `actionComplete` event.

**A tool says a module is not injected or a feature is off:** Turn on that ListView feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

## See also

* [Kanban](./kanban)
* [File Manager](./file-manager)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
