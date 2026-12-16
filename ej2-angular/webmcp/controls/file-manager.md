---
layout: post
title: File Manager in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular File Manager through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# File Manager in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular File Manager through natural-language prompts. The assistant uses the File Manager's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the current folder and selected files, navigate folders and open files, create, rename or delete items, or download and upload files.

## Step 1: Register the File Manager

Add the File Manager to the page. Then load its tools with `FileManagerWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/file-manager-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/file-manager-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/file-manager-cs1" %}

> The preview shows the File Manager. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The File Manager provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSelectedFiles` | Returns the files and folders selected in the filemanager (File Manager). Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getCurrentPath` | Returns the path of the folder the filemanager (File Manager) shows, for example /Documents/. | Yes |
| `getCurrentFolderItems` | Returns the files and folders of the folder the filemanager (File Manager) shows. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `navigateBackward` | Shows the parent folder in the filemanager (File Manager). | Yes |
| `openFile` | Opens a file, or shows a folder, of the current filemanager (File Manager) folder by its id (its name when the items have no id). | Yes |
| `refreshFiles` | Reloads the current filemanager (File Manager) folder. | Yes |
| `refreshLayout` | Recomputes the filemanager (File Manager) layout. | No |
| `searchFiles` | Filters the current filemanager (File Manager) folder by a search string, for example *.txt. | Yes |
| `closeDialog` | Closes the open filemanager (File Manager) dialog. | No |
| `selectAll` | Selects every item of the current filemanager (File Manager) folder. | Yes |
| `clearSelection` | Clears the filemanager (File Manager) selection. | Yes |
| `enableToolbarItems` | Enables filemanager (File Manager) toolbar items that this tool set disabled. | No |
| `disableToolbarItems` | Disables filemanager (File Manager) toolbar items by name, for example Delete. | No |
| `enableMenuItems` | Enables filemanager (File Manager) context menu items that this tool set disabled. | No |
| `disableMenuItems` | Disables filemanager (File Manager) context menu items by name, for example Open. | No |

### Data editing tools

These tools change the File Manager's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `createFolder` | Creates a folder in the current filemanager (File Manager) folder, after approval. | Yes | Yes |
| `renameItem` | Renames a file or folder of the current filemanager (File Manager) folder by its id (its name when the items have no id), after approval. | Yes | Yes |
| `deleteItems` | Deletes files or folders of the current filemanager (File Manager) folder by id (name when the items have no id), after approval. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `downloadFiles` | Downloads files or folders of the current filemanager (File Manager) folder by id (name when the items have no id), after approval. | Yes |
| `uploadFiles` | Opens the filemanager (File Manager) upload picker for the current folder, after approval. | No |

## Enable additional tools

The following tools are disabled by default: `refreshLayout`, `closeDialog`, `enableToolbarItems`, `disableToolbarItems`, `enableMenuItems`, `disableMenuItems`, `uploadFiles`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the File Manager should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the File Manager permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `filemanager.dialog.close` | Close dialog. | `closeDialog` |
| `filemanager.folders.create` | Add folders. | `createFolder` |
| `filemanager.items.delete` | Delete items. | `deleteItems` |
| `filemanager.items.download` | Download items. | `downloadFiles` |
| `filemanager.items.read` | Read the items. | `getSelectedFiles`, `getCurrentFolderItems` |
| `filemanager.items.rename` | Rename items. | `renameItem` |
| `filemanager.items.upload` | Upload items. | `uploadFiles` |
| `filemanager.menu.update` | Change the menu. | `enableMenuItems`, `disableMenuItems` |
| `filemanager.path.read` | Read the path. | `getCurrentPath` |
| `filemanager.selection.update` | Change the selection. | `selectAll`, `clearSelection` |
| `filemanager.toolbar.update` | Change the toolbar. | `enableToolbarItems`, `disableToolbarItems` |
| `filemanager.view.update` | Change the view. | `navigateBackward`, `openFile`, `refreshFiles`, `refreshLayout`, `searchFiles` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getSelectedFiles`: Returns the files and folders selected in the filemanager (File Manager).
* `navigateBackward`: Shows the parent folder in the filemanager (File Manager).
* `createFolder`: Creates a folder in the current filemanager (File Manager) folder, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No File Manager tools appear:** Call `WebMcp.Inject(FileManagerWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that File Manager feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Query Builder](./query-builder)
* [Form Builder](./form-builder)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
