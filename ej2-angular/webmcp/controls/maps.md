---
layout: post
title: Maps in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Maps through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Maps in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Maps through natural-language prompts. The assistant uses the Maps' own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read map settings and layer data, zoom and pan, replace layer data, add or remove layers and markers, or export and print the map.

## Step 1: Register the Maps

Add the Maps to the page. Then load its tools with `MapsWebMcp` and register it with `WebMcp.register` in its `loaded` event.

> Do not use the `ejsWebMcp` directive for this component. The directive registers when the view is ready, but this component finishes drawing later, so register it in the `loaded` event and call `dispose()` on the handle in `ngOnDestroy`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/maps-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/maps-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/maps-cs1" %}

> The preview shows the Maps. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Maps provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getInfo` | Returns the Maps configuration: layers, marker groups, zoom state, centre and projection. | Yes |
| `getLayerData` | Returns the data source rows bound to a Maps layer. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `zoomToCoordinates` | Zooms the Maps to fit a latitude/longitude bounding box. | Yes |
| `zoomToPosition` | Centres the Maps on a coordinate at a zoom factor. | Yes |
| `pan` | Pans the Maps one step in a direction. | Yes |
| `resetZoom` | Resets the Maps zoom and centre to the view it had when it was registered. | Yes |
| `selectShape` | Selects or deselects Maps shapes whose shape-data property matches a value (for example name = "France"). | Yes |
| `updateLayer` | Updates Maps layer settings: visibility, shape colours and colour mapping, data labels, tooltip, selection, highlight. | Yes |

### Data editing tools

These tools change the Maps' data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `updateLayerDataSource` | Replaces the rows of a Maps layer (they drive shape colours, bubbles and labels). | Yes | Yes |
| `addLayer` | Adds an https tile layer to the Maps. | Yes | Yes |
| `removeLayer` | Removes a Maps layer. | Yes | Yes |
| `addMarkers` | Adds a marker group with latitude/longitude rows to a Maps layer. | Yes | Yes |
| `updateMarkerDataSource` | Replaces the rows of a Maps marker group (for example to move vehicles). | Yes | Yes |
| `removeMarkers` | Removes a marker group from a Maps layer. | Yes | Yes |

### Export tools

These tools send data out of the page, so they always ask the user first.

| Tool | What it does | Enabled by default |
|---|---|---|
| `export` | Exports the Maps to a PNG, JPEG, SVG or PDF file. | Yes |
| `print` | Prints the Maps. | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Maps permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `maps.data.read` | Read the data. | `getLayerData` |
| `maps.data.update` | Change the data. | `updateLayerDataSource` |
| `maps.layers.create` | Add layers. | `addLayer` |
| `maps.layers.delete` | Delete layers. | `removeLayer` |
| `maps.layers.read` | Read the layers. | `getInfo` |
| `maps.layers.update` | Change the layers. | `updateLayer` |
| `maps.map.export` | Export, copy or print the map. | `export`, `print` |
| `maps.markers.create` | Add markers. | `addMarkers` |
| `maps.markers.delete` | Delete markers. | `removeMarkers` |
| `maps.markers.update` | Change the markers. | `updateMarkerDataSource` |
| `maps.selection.update` | Change the selection. | `selectShape` |
| `maps.view.update` | Change the view. | `zoomToCoordinates`, `zoomToPosition`, `pan`, `resetZoom` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getInfo`: Returns the Maps configuration: layers, marker groups, zoom state, centre and projection.
* `zoomToCoordinates`: Zooms the Maps to fit a latitude/longitude bounding box.
* `updateLayerDataSource`: Replaces the rows of a Maps layer (they drive shape colours, bubbles and labels).

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Maps tools appear:** Call `WebMcp.Inject(MapsWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Maps feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Sankey Chart](./sankey-chart)
* [Diagram](./diagram)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
