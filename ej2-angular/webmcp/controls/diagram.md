---
layout: post
title: Diagram in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Diagram through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Diagram in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Diagram through natural-language prompts. The assistant uses the Diagram's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read the diagram, select nodes, zoom and pan, create nodes and connectors, or export and print the diagram.

## Register the Diagram

Add the Diagram to the page. Then load its tools with `DiagramWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/diagram-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/diagram-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/diagram-cs1" %}

> The preview shows the Diagram. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Diagram provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration; see [Turn on more tools](#enable-additional-tools).

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getDiagramData` | Returns the Diagram content as JSON, Mermaid text, or PNG, JPG or SVG image data. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `manageNodeSelection` | Selects Diagram nodes and connectors by id, selects all of them, or clears the selection. | Yes |
| `navigateAndZoomDiagram` | Zooms, pans, resets or fits the Diagram viewport, or brings an area of the Diagram into view. | Yes |

### Data editing tools

These tools change the Diagram's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `createDiagramNode` | Adds a Basic or Flow shape node to the Diagram, after approval. | Yes | Yes |
| `createSpecializedDiagramNode` | Adds a BPMN, ER entity, UML or swimlane node to the Diagram from structured fields, after approval. | Yes | Yes |
| `createDiagramConnector` | Connects two Diagram nodes, after approval. | Yes | Yes |
| `createSpecializedRelationship` | Adds an ER, UML class or BPMN relationship between two Diagram nodes, after approval. | Yes | Yes |
| `arrangeAndAlignObjects` | Aligns, distributes or sizes Diagram objects (the given ids, or the selection), after approval. | Yes | Yes |
| `arrangeZOrder` | Changes the stacking order of Diagram objects (the given ids, or the selection), after approval. | Yes | Yes |
| `manageGroupsAndHierarchies` | Groups Diagram nodes or removes their grouping, or adds or removes children of a Diagram group, after approval. | Yes | Yes |
| `manageAnnotationsAndLabels` | Adds, updates or deletes a label on a Diagram node or connector, after approval. | Yes | Yes |
| `managePorts` | Adds connection ports to a Diagram node, or removes one, after approval. | Yes | Yes |
| `manageLayers` | Adds or removes a Diagram layer, or moves Diagram objects into a layer, after approval. | Yes | Yes |
| `applyLayoutToNodes` | Applies an automatic layout to the Diagram, optionally chaining unconnected nodes, after approval. | Yes | Yes |
| `deleteFromDiagram` | Deletes Diagram objects (the given ids, or the selection) and their connectors, after approval. | Yes | Yes |
| `clearDiagram` | Deletes every node and connector of the Diagram, after approval. | No | Yes |
| `manageUndoRedo` | Undoes or redoes the last Diagram change, after approval. | Yes | Yes |
| `clearHistory` | Clears the Diagram undo and redo history, after approval. | No | Yes |
| `manageClipboardOperations` | Copies or cuts Diagram objects (the given ids, or the selection), or pastes them, after approval. | Yes | Yes |
| `manageInteractionMode` | Makes the Diagram read-only or editable for the user, after approval. | No | Yes |
| `enableEditingMode` | Turns Diagram editing on or off for the user, after approval. | No | Yes |
| `loadDiagram` | Replaces the Diagram with saved Diagram JSON, after approval. | No | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `exportDiagram` | Downloads the Diagram as JSON, Mermaid, PNG, JPG or SVG for the user, after approval. | Yes |
| `printDiagram` | Prints the Diagram, after approval. | Yes |

## Enable additional tools

The following tools are disabled by default: `clearDiagram`, `clearHistory`, `manageInteractionMode`, `enableEditingMode`, `loadDiagram`.

To enable one, list it in `enabledTools`. `enabledTools` replaces the default list, so include every tool the Diagram should expose.

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Diagram permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `diagram.annotations.update` | Change the annotations. | `manageAnnotationsAndLabels` |
| `diagram.clipboard.update` | Change the clipboard. | `manageClipboardOperations` |
| `diagram.connectors.create` | Add connectors. | `createDiagramConnector`, `createSpecializedRelationship` |
| `diagram.content.export` | Export, copy or print the content. | `exportDiagram`, `printDiagram` |
| `diagram.content.load` | Load the content. | `loadDiagram` |
| `diagram.content.read` | Read the content. | `getDiagramData` |
| `diagram.history.delete` | Delete history. | `clearHistory` |
| `diagram.history.update` | Change the history. | `manageUndoRedo` |
| `diagram.layers.update` | Change the layers. | `manageLayers` |
| `diagram.layout.update` | Change the layout. | `applyLayoutToNodes` |
| `diagram.nodes.create` | Add nodes. | `createDiagramNode`, `createSpecializedDiagramNode` |
| `diagram.objects.delete` | Delete objects. | `deleteFromDiagram`, `clearDiagram` |
| `diagram.objects.update` | Change the objects. | `arrangeAndAlignObjects`, `arrangeZOrder`, `manageGroupsAndHierarchies` |
| `diagram.ports.update` | Change the ports. | `managePorts` |
| `diagram.selection.update` | Change the selection. | `manageNodeSelection` |
| `diagram.settings.update` | Change the settings. | `manageInteractionMode`, `enableEditingMode` |
| `diagram.view.update` | Change the view. | `navigateAndZoomDiagram` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getDiagramData`: Returns the Diagram content as JSON, Mermaid text, or PNG, JPG or SVG image data.
* `manageNodeSelection`: Selects Diagram nodes and connectors by id, selects all of them, or clears the selection.
* `createDiagramNode`: Adds a Basic or Flow shape node to the Diagram, after approval.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Diagram tools appear:** Call `WebMcp.Inject(DiagramWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Diagram feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Maps](./maps)
* [Ribbon](./ribbon)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
