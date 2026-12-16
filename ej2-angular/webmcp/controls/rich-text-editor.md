---
layout: post
title: Rich Text Editor in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Rich Text Editor through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Rich Text Editor in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Rich Text Editor through natural-language prompts. The assistant uses the Rich Text Editor's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the content and selected HTML, select content, open dialogs, insert and format content, set block types and alignment, or print the content.

## Step 1: Register the Rich Text Editor

Add the Rich Text Editor to the page. Then load its tools with `RichTextEditorWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/rich-text-editor-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/rich-text-editor-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/rich-text-editor-cs1" %}

> The preview shows the Rich Text Editor. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Rich Text Editor provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getContent` | Reads the whole HTML content of the RichTextEditor. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSelectedHtml` | Reads the HTML of the current selection in the RichTextEditor. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `selectAllContent` | Selects all content of the RichTextEditor, so a following formatting call acts on the whole document. | Yes |
| `showDialog` | Opens a built-in insert dialog of the RichTextEditor (link, image, audio, video or table) for the user to fill in. | No |
| `closeDialog` | Closes a built-in insert dialog of the RichTextEditor. | No |

### Data editing tools

These tools change the Rich Text Editor's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `insertContent` | Inserts HTML or plain text at the cursor of the RichTextEditor, replacing the selection. | Yes | Yes |
| `formatSelectedContent` | Applies an inline format to the selection in the RichTextEditor. | Yes | Yes |
| `setBlockType` | Changes the block around the selection in the RichTextEditor to a paragraph, heading, quote or preformatted text. | Yes | Yes |
| `setTextAlignment` | Sets the text alignment of the selection in the RichTextEditor. | Yes | Yes |
| `insertLink` | Inserts a link, or turns the selection into a link, in the RichTextEditor. | Yes | Yes |
| `insertImage` | Inserts an image from a URL at the cursor of the RichTextEditor. | Yes | Yes |
| `undoLastAction` | Undoes the last change in the RichTextEditor. | Yes | Yes |
| `redoLastAction` | Redoes the last undone change in the RichTextEditor. | Yes | Yes |
| `clearFormatting` | Removes the inline formatting of the selection in the RichTextEditor. | Yes | Yes |
| `setCodeBlock` | Inserts a code block for a programming language at the cursor of the RichTextEditor. | Yes | Yes |
| `applyNumberedListFormat` | Applies a numbered list style to the selection in the RichTextEditor. | Yes | Yes |
| `applyBulletedListFormat` | Applies a bulleted list style to the selection in the RichTextEditor. | Yes | Yes |
| `insertBR` | Inserts a line break at the cursor of the RichTextEditor. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `printContent` | Prints the content of the RichTextEditor, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `showDialog`, `closeDialog`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Rich Text Editor should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Rich Text Editor permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `richtexteditor.content.export` | Export, copy or print the content. | `printContent` |
| `richtexteditor.content.read` | Read the content. | `getContent`, `getSelectedHtml` |
| `richtexteditor.content.update` | Change the content. | `insertContent`, `formatSelectedContent`, `setBlockType`, `setTextAlignment`, `insertLink`, `insertImage`, `undoLastAction`, `redoLastAction`, `clearFormatting`, `setCodeBlock`, `applyNumberedListFormat`, `applyBulletedListFormat`, `insertBR` |
| `richtexteditor.selection.update` | Change the selection. | `selectAllContent` |
| `richtexteditor.view.update` | Change the view. | `showDialog`, `closeDialog` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getContent`: Reads the whole HTML content of the RichTextEditor.
* `selectAllContent`: Selects all content of the RichTextEditor, so a following formatting call acts on the whole document.
* `printContent`: Prints the content of the RichTextEditor, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Rich Text Editor tools appear:** Call `WebMcp.Inject(RichTextEditorWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Rich Text Editor feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [PDF Viewer](./pdf-viewer)
* [Block Editor](./block-editor)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
