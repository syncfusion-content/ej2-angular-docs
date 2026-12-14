---
layout: post
title: Citation Viewer in Angular AI AssistView | Syncfusion®
description: Reference for the Citation Viewer primitive: sources, regions, metadata, navigation, events and methods for showing answer sources in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Citation Viewer primitive in Angular AI AssistView

The Citation Viewer is a standalone primitive that shows the sources behind an answer. It displays each source with its title, site or document, the quoted passage and optional page regions, and lets users move between sources.

## When to use

Use the Citation Viewer when an answer cites sources and users need to check them, either in the AI AssistView or in your own interface. For the citation chips in AI AssistView responses, see [Citations](../citations.md).

## Properties

The properties that configure the Citation Viewer sources, highlighted regions and metadata.

| Property | Type | Default | Description |
|---|---|---|---|
| `sources` | `CitationSource[]` | `[]` | Sources to show. Each source has an `id`, `index`, `title`, `url`, `siteName`, `iconUrl`, `documentName`, `page`, `section`, `quote`, `contextBefore`, `contextAfter`, `previewUrl`, `publishedAt` and `score`. |
| `regions` | `CitationRegion[]` | `[]` | Page regions highlighted in a source, each with `page`, `x`, `y`, `width` and `height`. |
| `metadata` | `CitationMetadataItem[]` | `[]` | Extra information shown for a source, each with a `label` and `value`. |

The following example attaches the Citation Viewer to an answer that contains `[n]` markers, which become citation chips.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/citation-viewer/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/citation-viewer/basic" %}

## Events

The events that the Citation Viewer fires when it opens, closes or the shown source changes.

| Event | Fires when |
|---|---|
| `beforeOpen` | The viewer is about to open. |
| `opened` | The viewer has opened. |
| `closed` | The viewer has closed, with the reason. |
| `sourceChange` | The source shown changes. |
| `sourceOpen` | The user opens the original source. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open, close, navigate and destroy the Citation Viewer.

| Method | Description |
|---|---|
| `open(index?)` | Opens the viewer at a source. |
| `close()` | Closes the viewer. |
| `next()` / `previous()` | Shows the next or previous source. |
| `showList()` | Shows the list of all sources. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Citations](../citations.md) describes the citation chips in AI AssistView responses.
- [Agent and Model Settings](../agent-and-model-settings.md) describes the models that produce the cited answers.
