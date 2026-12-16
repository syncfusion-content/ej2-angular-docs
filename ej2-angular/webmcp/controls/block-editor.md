---
layout: post
title: Block Editor in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Block Editor through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Block Editor in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Block Editor through natural-language prompts. The assistant uses the Block Editor's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the blocks or HTML, select content, add, insert, update or replace blocks, and print the content.

## Step 1: Register the Block Editor

Add the Block Editor to the page. Then load its tools with `BlockEditorWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/block-editor-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/block-editor-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/block-editor-cs1" %}

> The preview shows the Block Editor. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Block Editor provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `inspectBlockEditor` | Returns the BlockEditor document outline (block ids, types and nesting, no text), the selected block ids, the read-only state and the editor settings. | Yes |
| `getBlockEditorBlocks` | Returns the BlockEditor blocks as block JSON, for the whole document or for one block and its children. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getBlockEditorHtml` | Returns one slice of the BlockEditor document, or of one block, serialised as HTML. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `setBlockEditorSelection` | Moves the BlockEditor caret or selection: Cursor places a caret at a character offset of a block, Block selects one block, All selects every block. | Yes |
| `updateBlockEditorProperties` | Updates BlockEditor settings: width, height, locale, right-to-left, drag-and-drop and the undo stack depth. | No |

### Data editing tools

These tools change the Block Editor's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addBlockEditorBlock` | Adds one block to the BlockEditor document after a target block (before it when isAfter is false), or at the end. | Yes | Yes |
| `insertBlockEditorBlocks` | Inserts blocks, in order, into the BlockEditor document after a target block (or after the caret). | Yes | Yes |
| `setBlockEditorContent` | Replaces the whole BlockEditor document with flat blocks or with HTML. | Yes | Yes |
| `updateBlockEditorBlock` | Updates one BlockEditor block: its type, text (plain or HTML), indent or type-specific properties. | Yes | Yes |
| `removeBlockEditorBlock` | Deletes one BlockEditor block and its children. | Yes | Yes |
| `moveBlockEditorBlock` | Moves a BlockEditor block to the position of another block, as drag and drop does: before a target above it, after a target below it. | Yes | Yes |
| `formatBlockEditorText` | Formats a character range of one BlockEditor text block. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `printBlockEditor` | Prints the BlockEditor document, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `updateBlockEditorProperties`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Block Editor should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Block Editor permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `blockeditor.blocks.create` | Add blocks. | `addBlockEditorBlock`, `insertBlockEditorBlocks` |
| `blockeditor.blocks.delete` | Delete blocks. | `removeBlockEditorBlock` |
| `blockeditor.blocks.move` | Move blocks. | `moveBlockEditorBlock` |
| `blockeditor.blocks.read` | Read the blocks. | `getBlockEditorBlocks`, `getBlockEditorHtml` |
| `blockeditor.blocks.update` | Change the blocks. | `updateBlockEditorBlock` |
| `blockeditor.document.export` | Export, copy or print the document. | `printBlockEditor` |
| `blockeditor.document.read` | Read the document. | `inspectBlockEditor` |
| `blockeditor.document.replace` | Replace the document. | `setBlockEditorContent` |
| `blockeditor.selection.update` | Change the selection. | `setBlockEditorSelection` |
| `blockeditor.settings.update` | Change the settings. | `updateBlockEditorProperties` |
| `blockeditor.text.format` | Format text. | `formatBlockEditorText` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `inspectBlockEditor`: Returns the BlockEditor document outline (block ids, types and nesting, no text), the selected block ids, the read-only state and the editor settings.
* `setBlockEditorSelection`: Moves the BlockEditor caret or selection: Cursor places a caret at a character offset of a block, Block selects one block, All selects every block.
* `printBlockEditor`: Prints the BlockEditor document, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Block Editor tools appear:** Call `WebMcp.Inject(BlockEditorWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Block Editor feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Rich Text Editor](./rich-text-editor)
* [Chart](./chart)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
