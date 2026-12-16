---
layout: post
title: DOCX Editor in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular DOCX Editor through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# DOCX Editor in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular DOCX Editor through natural-language prompts. The assistant uses the DOCX Editor's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the selected text, bookmarks and page count, find and select text, insert and replace text, add bookmarks, or save and print the document.

## Step 1: Register the DOCX Editor

Add the DOCX Editor to the page. Then load its tools with `DocumentEditorWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/docx-editor-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/docx-editor-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/docx-editor-cs1" %}

> The preview shows the DOCX Editor. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The DOCX Editor provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getSelectedText` | Returns the plain text selected in the DocumentEditor. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getSelectedContent` | Returns the content selected in the DocumentEditor as SFDT JSON. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getBookmarks` | Returns the names of all bookmarks in the DocumentEditor document. | Yes |
| `getPageCount` | Returns the number of pages in the DocumentEditor document. | Yes |
| `findAll` | Finds and highlights every occurrence of a text in the DocumentEditor. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `find` | Selects the next occurrence of a text in the DocumentEditor, from the current selection. | Yes |
| `select` | Selects the DocumentEditor content between two hierarchical positions such as "0;0;1" (section;block;offset). | Yes |
| `selectAll` | Selects all content of the DocumentEditor document. | Yes |
| `selectCurrentWord` | Selects the word at the cursor in the DocumentEditor. | Yes |
| `selectParagraph` | Selects the paragraph at the cursor in the DocumentEditor. | Yes |
| `selectBookmark` | Selects the content of a named bookmark in the DocumentEditor. | Yes |
| `goToPage` | Moves the DocumentEditor cursor to the start of a 1-based page number. | Yes |
| `configureDocumentEditorSettings` | Changes DocumentEditor display and behavior settings (ruler, bookmarks, hidden marks, navigation pane, fonts, table limits). | No |

### Data editing tools

These tools change the DOCX Editor's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `insertText` | Inserts plain text at the DocumentEditor cursor, replacing the selection. | Yes | No |
| `paste` | Pastes SFDT content at the DocumentEditor cursor, after approval. | Yes | Yes |
| `replaceAll` | Replaces every occurrence of a text in the DocumentEditor, after approval. | Yes | Yes |
| `insertBookmark` | Adds a named bookmark around the DocumentEditor selection, after approval. | Yes | Yes |
| `insertField` | Inserts a field with a field code at the DocumentEditor cursor, after approval. | Yes | Yes |
| `insertImage` | Inserts a PNG, JPEG, GIF or BMP image (base64 data URI or https URL) in the DocumentEditor, after approval. | Yes | Yes |
| `insertHyperlink` | Inserts an http, https or mailto hyperlink at the DocumentEditor selection, after approval. | Yes | Yes |
| `formatCharacter` | Applies character formatting (bold, italic, underline, font, colors, caps) to the selection in the DocumentEditor. | Yes | No |
| `formatParagraph` | Applies paragraph formatting (alignment, indents, spacing) to the selected paragraphs in the DocumentEditor. | Yes | No |
| `enforceProtection` | Protects the DocumentEditor document with a password and a protection type. | No | Yes |
| `stopProtection` | Removes the DocumentEditor document's protection with its password. | No | Yes |
| `insertEditingRegion` | Marks the selection in the DocumentEditor as a region that stays editable when the document is protected, for everyone or for one named user. | No | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `saveDocument` | Downloads the DocumentEditor document for the user as Docx (default), Dotx, Txt or Sfdt, after approval. | Yes |
| `print` | Opens the browser print dialog for the DocumentEditor document, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `configureDocumentEditorSettings`, `enforceProtection`, `stopProtection`, `insertEditingRegion`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the DOCX Editor should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the DOCX Editor permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `documenteditor.bookmarks.create` | Add bookmarks. | `insertBookmark` |
| `documenteditor.bookmarks.read` | Read the bookmarks. | `getBookmarks` |
| `documenteditor.content.read` | Read the content. | `getSelectedText`, `getSelectedContent`, `findAll` |
| `documenteditor.content.update` | Change the content. | `insertText`, `paste`, `replaceAll`, `insertField`, `insertImage`, `insertHyperlink` |
| `documenteditor.document.export` | Export, copy or print the document. | `saveDocument` |
| `documenteditor.document.print` | Print the document. | `print` |
| `documenteditor.document.read` | Read the document. | `getPageCount` |
| `documenteditor.format.update` | Change the format. | `formatCharacter`, `formatParagraph` |
| `documenteditor.protection.delete` | Delete protection. | `stopProtection` |
| `documenteditor.protection.update` | Change the protection. | `enforceProtection`, `insertEditingRegion` |
| `documenteditor.selection.update` | Change the selection. | `find`, `select`, `selectAll`, `selectCurrentWord`, `selectParagraph`, `selectBookmark` |
| `documenteditor.settings.update` | Change the settings. | `configureDocumentEditorSettings` |
| `documenteditor.view.update` | Change the view. | `goToPage` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getSelectedText`: Returns the plain text selected in the DocumentEditor.
* `find`: Selects the next occurrence of a text in the DocumentEditor, from the current selection.
* `insertText`: Inserts plain text at the DocumentEditor cursor, replacing the selection.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No DOCX Editor tools appear:** Call `WebMcp.Inject(DocumentEditorWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that DOCX Editor feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Form Renderer](./form-renderer)
* [PDF Viewer](./pdf-viewer)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
