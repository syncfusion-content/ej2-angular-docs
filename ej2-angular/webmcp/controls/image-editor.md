---
layout: post
title: Image Editor in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Image Editor through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Image Editor in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Image Editor through natural-language prompts. The assistant uses the Image Editor's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to crop, rotate, flip, straighten, resize or zoom the image, apply filters and frames, draw and edit annotations, redact areas, undo and redo edits, or export the image.

## Register the Image Editor

Add the Image Editor to the page. Then load its tools with `ImageEditorWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/image-editor-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/image-editor-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/image-editor-cs1" %}

> The preview shows the Image Editor. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Editor` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Image Editor provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Choose the tools](#choose-the-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getImageInfo` | Returns whether the Image Editor has an image, its displayed dimension, and whether undo and redo are available. | Yes |
| `listShapes` | Lists the annotation shapes drawn in the Image Editor with their ids and settings; their text is user content. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |
| `listRedacts` | Lists the blur and pixelate redaction areas of the Image Editor image with their ids. | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `zoomImage` | Zooms the Image Editor image to a zoom factor; 1 is the original size. | Yes |

### Data editing tools

These tools change the Image Editor's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `openImage` | Opens an image from an http, https, blob, relative or image data URL in the Image Editor, replacing the current image. | Yes | Yes |
| `rotateImage` | Rotates the Image Editor image by 90 degrees clockwise or counter clockwise; the editor adds no undo step for it, so undoEdit does not reverse it. | Yes | Yes |
| `flipImage` | Flips the Image Editor image horizontally or vertically; the editor adds no undo step for it, so undoEdit does not reverse it. | Yes | Yes |
| `straightenImage` | Straightens the Image Editor image by an angle between -45 and 45 degrees. | Yes | Yes |
| `cropImage` | Crops the Image Editor image to a Custom area, a Circle, a Square or an aspect ratio such as 16:9. | Yes | Yes |
| `resizeImage` | Resizes the Image Editor image to a width and height in pixels. | Yes | Yes |
| `finetuneImage` | Adjusts the brightness, contrast, hue, saturation, exposure, opacity or blur of the Image Editor image. | Yes | Yes |
| `applyFilter` | Applies a predefined filter to the Image Editor image. | Yes | Yes |
| `drawFrame` | Draws a decorative frame around the Image Editor image. | Yes | Yes |
| `resetImage` | Resets the Image Editor image to its original state and clears the edit history. | Yes | Yes |
| `addShape` | Draws a Rectangle, Ellipse, Line, Arrow or Text annotation on the Image Editor image and returns its id; coordinates are canvas pixels, and the shape starts on the image. | Yes | Yes |
| `updateShape` | Updates the position, size, colors, text or rotation of an Image Editor shape; only the given settings change, and the shape still starts on the image. | Yes | Yes |
| `deleteShape` | Deletes an annotation shape from the Image Editor image by id. | Yes | Yes |
| `cloneShape` | Duplicates an Image Editor shape by id and returns the id of the copy. | Yes | Yes |
| `arrangeShape` | Changes the stacking order of an Image Editor shape. | Yes | Yes |
| `addRedact` | Hides an area inside the Image Editor image with a blur or pixelate redaction and returns its id. | Yes | Yes |
| `deleteRedact` | Deletes a redaction from the Image Editor image by id. | Yes | Yes |
| `undoEdit` | Undoes the last edit of the Image Editor image. | Yes | Yes |
| `redoEdit` | Re-applies the last undone edit of the Image Editor image. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `exportImage` | Downloads the edited Image Editor image as a file for the user, after approval; the result holds no image data. | Yes |

## Choose the tools

All Image Editor tools are enabled by default. To expose only some of them, list those in `enabledTools`. See [Turn tools on or off](../turn-tools-on-or-off).

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Image Editor permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `imageeditor.history.update` | Undo and redo edits. | `undoEdit`, `redoEdit` |
| `imageeditor.image.export` | Export the image. | `exportImage` |
| `imageeditor.image.open` | Open an image. | `openImage` |
| `imageeditor.image.read` | Read the image information. | `getImageInfo` |
| `imageeditor.image.reset` | Reset the image. | `resetImage` |
| `imageeditor.image.update` | Change the image. | `rotateImage`, `flipImage`, `straightenImage`, `cropImage`, `resizeImage`, `finetuneImage`, `applyFilter`, `drawFrame` |
| `imageeditor.redactions.delete` | Delete redactions. | `deleteRedact` |
| `imageeditor.redactions.read` | Read the redactions. | `listRedacts` |
| `imageeditor.redactions.update` | Add redactions. | `addRedact` |
| `imageeditor.shapes.delete` | Delete shapes. | `deleteShape` |
| `imageeditor.shapes.read` | Read the shapes. | `listShapes` |
| `imageeditor.shapes.update` | Add and change shapes. | `addShape`, `updateShape`, `cloneShape`, `arrangeShape` |
| `imageeditor.view.update` | Change the view. | `zoomImage` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getImageInfo`: Returns whether the Image Editor has an image, its displayed dimension, and whether undo and redo are available.
* `zoomImage`: Zooms the Image Editor image to a zoom factor; 1 is the original size.
* `cropImage`: Crops the Image Editor image to a Custom area, a Circle, a Square or an aspect ratio such as 16:9.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Image Editor tools appear:** Call `WebMcp.Inject(ImageEditorWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Image Editor feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [DOCX Editor](./docx-editor)
* [PDF Viewer](./pdf-viewer)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
