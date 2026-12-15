---
layout: post
title: File Preview in Angular AI AssistView | Syncfusion®
description: Learn how a generated file appears as a file card in the Angular AI AssistView and which file types open in the preview pane, a new tab or download.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# File Preview in Angular AI AssistView

When the assistant generates a file, the response shows a file card. Clicking the card opens the file in a preview pane beside the conversation, when the file type can be previewed. The preview depends on the file's extension and MIME type, not on a property you set.

## Opening a file preview

A generated file appears in the response as a file card that shows the file name and its kind, for example `Markdown · MD`. Click the file card to open the file in the preview pane. The pane opens beside the messages and the composer, and its close button removes it.

The following example sends a generated Markdown file and a CSV file with a response. The provider passes each file to the response with `sink.file()`, and each file card opens the preview pane.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/file-preview/file-card/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/file-preview/file-card/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/file-preview/file-card" %}

## Supported file types

The table lists how each file type is handled. A type is matched by its extension first, then by its MIME type.

| Handling | File types | Behavior |
|---|---|---|
| Preview in the pane: PDF | `.pdf`, `application/pdf` | Shown in the pane. |
| Preview in the pane: image | `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.svg`, and any `image/*` type | Shown in the pane. |
| Preview in the pane: Markdown | `.md`, `.markdown`, `text/markdown` | Shown as rendered Markdown. A **Code** tab shows the source, and a **Preview** tab returns to the rendered view. |
| Preview in the pane: HTML | `.html`, `.htm`, `text/html` | Shown as a rendered page. A **Code** tab shows the source, and a **Preview** tab returns to the rendered view. |
| Preview in the pane: text | `.txt`, `.csv`, `.json`, `.log`, `.xml`, and any `text/*`, JSON or XML type | Shown as plain text. |
| Open in a new browser tab | `.docx`, `.xlsx`, `.pptx`, `.zip`, `.bin` | Opened in a new tab, not in the pane. |
| Download only | Any other type | The pane shows the message "This file type cannot be previewed. Download it to open it." Use the download action instead. |

If a file's link has expired or cannot be loaded, the preview shows a message and the file can still be downloaded.

## File types the assistant can create

The built-in create-file tool can create files in these formats: `md`, `txt`, `csv`, `json`, `xml`, `html` and `svg`. Each of these has a preview type in the table above.

## Related topics

- [File Attachments](file-attachments.md) describes how users attach files to a prompt and the limits that apply to them.
