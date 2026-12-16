---
layout: post
title: PDF Viewer in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular PDF Viewer through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# PDF Viewer in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular PDF Viewer through natural-language prompts. The assistant uses the PDF Viewer's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read page details, page text, form fields and annotations, go to pages and bookmarks, search and zoom, add, update or delete annotations and redactions, or download, print and copy text.

## Step 1: Register the PDF Viewer

Add the PDF Viewer to the page. Then load its tools with `PdfViewerWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/pdf-viewer-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/pdf-viewer-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/pdf-viewer-cs1" %}

> The preview shows the PDF Viewer. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The PDF Viewer provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getPageInfo` | Returns the size and rotation of one page of the PdfViewer document, and its page count. | Yes |
| `getPageText` | Returns the text of up to 10 pages of the PdfViewer document (1-based, endPage inclusive). Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getFormFields` | Returns the form fields of the PdfViewer document with their values, optionally for one page. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getAnnotations` | Returns the annotations of the PdfViewer document, optionally for one page. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `getBookmarks` | Returns the bookmarks of the PdfViewer document with their target pages. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `goToPage` | Moves the PdfViewer to a page (1-based), or to the first, last, next or previous page. | Yes |
| `goToBookmark` | Moves the PdfViewer to the target of a bookmark, by the id getBookmarks returns. | Yes |
| `searchText` | Highlights the matches of a text in the PdfViewer document and returns how many each page has. | Yes |
| `setZoom` | Sets the PdfViewer zoom in percent, zooms in or out, or fits the page or its width. | Yes |

### Data editing tools

These tools change the PDF Viewer's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `addAnnotation` | Adds one annotation to a page of the PdfViewer document. | Yes | No |
| `updateAnnotation` | Changes the bounds, colours, opacity, thickness, text or font of one PdfViewer annotation. | Yes | No |
| `deleteAnnotations` | Deletes PdfViewer annotations by id, after approval. | Yes | Yes |
| `addRedaction` | Marks PdfViewer content for redaction: an area of a page, whole pages, or every match of a text (at most 100 marks). | Yes | No |
| `updateRedaction` | Changes the bounds, fill, overlay text or font colour of one PdfViewer redaction mark. | Yes | No |
| `applyRedactions` | Applies every PdfViewer redaction mark, after approval. | Yes | Yes |
| `addFormField` | Adds one form field to the PdfViewer document, by type, unique name, page and bounds. | Yes | No |
| `updateFormField` | Changes one PdfViewer form field: bounds, value, tooltip, limits, visibility, options, or locks it. | Yes | No |
| `resetFormFields` | Clears the values of up to 50 PdfViewer form fields, by id. | Yes | No |
| `deleteFormFields` | Deletes up to 50 PdfViewer form fields by id, after approval. | Yes | Yes |
| `extractPages` | Replaces the PdfViewer document with the named pages, for example 1,3,5-7, after approval. | Yes | Yes |
| `undo` | Undoes the last change the PdfViewer recorded. | Yes | No |
| `redo` | Redoes the last change the PdfViewer undid. | Yes | No |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `download` | Downloads the PdfViewer document as a PDF file, after approval. | Yes |
| `print` | Prints the PdfViewer document, after approval. | Yes |
| `copySelectedText` | Copies the text selected in the PdfViewer to the clipboard, after approval. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the PDF Viewer permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `pdfviewer.annotations.delete` | Delete annotations. | `deleteAnnotations` |
| `pdfviewer.annotations.read` | Read the annotations. | `getAnnotations` |
| `pdfviewer.annotations.write` | Change the annotations. | `addAnnotation`, `updateAnnotation` |
| `pdfviewer.document.export` | Export, copy or print the document. | `download`, `print`, `copySelectedText` |
| `pdfviewer.document.read` | Read the document. | `getPageInfo`, `getBookmarks` |
| `pdfviewer.forms.delete` | Delete forms. | `deleteFormFields` |
| `pdfviewer.forms.read` | Read the forms. | `getFormFields` |
| `pdfviewer.forms.write` | Change the forms. | `addFormField`, `updateFormField`, `resetFormFields` |
| `pdfviewer.history.update` | Change the history. | `undo`, `redo` |
| `pdfviewer.pages.extract` | Extract the pages. | `extractPages` |
| `pdfviewer.redaction.apply` | Apply redaction. | `applyRedactions` |
| `pdfviewer.redaction.write` | Change the redaction. | `addRedaction`, `updateRedaction` |
| `pdfviewer.text.read` | Read the text. | `getPageText` |
| `pdfviewer.view.update` | Change the view. | `goToPage`, `goToBookmark`, `searchText`, `setZoom` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getPageInfo`: Returns the size and rotation of one page of the PdfViewer document, and its page count.
* `goToPage`: Moves the PdfViewer to a page (1-based), or to the first, last, next or previous page.
* `addAnnotation`: Adds one annotation to a page of the PdfViewer document.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No PDF Viewer tools appear:** Call `WebMcp.Inject(PdfViewerWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that PDF Viewer feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [DOCX Editor](./docx-editor)
* [Rich Text Editor](./rich-text-editor)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
