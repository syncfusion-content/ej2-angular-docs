---
layout: post
title: Citations in Angular AI AssistView | Syncfusion®
description: Show numbered source references in Angular AI AssistView responses with the sources and showCitations properties and the citation viewer.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Citations in Angular AI AssistView

Citations link statements in an AI response to the sources they come from. When a response refers to a source with a number in square brackets, such as `[1]`, the AI AssistView renders that reference as a citation chip. Users can see the title, domain and snippet of each source, so they can check the answer against the original.

## Providing sources

The [sources](../api/ai-assistview#sources) property holds the sources cited by the response. Each source has the following fields:

| Field | Description |
|---|---|
| `title` | Title of the source. |
| `url` | Address of the source. |
| `domain` | Domain name shown with the source. |
| `snippet` | Optional excerpt from the source. |
| `index` | Optional citation number used in the text as `[n]`. When it is not set, the position of the source in `sources` (starting at 1) is used. |

## Showing citation chips

The [showCitations](../api/ai-assistview#showcitations) property controls whether `[n]` source references in responses render as citation chips. It is `true` by default.

This example passes two sources with a response, and the `[1]` and `[2]` references in the text render as citation chips.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/citations/show-citations/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/citations/show-citations/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/citations/show-citations" %}

## Opening sources

The [confirmExternalLinks](../api/ai-assistview#confirmexternallinks) property controls whether opening a link to another site asks the user for confirmation; it is `true` by default. Domains listed in the [trustedLinkDomains](../api/ai-assistview#trustedlinkdomains) property open without that confirmation.

## Related topics

- [Citation Viewer primitive](primitives/citation-viewer.md) describes the standalone viewer API.
- [Assist View](assist-view.md) describes the other response settings.
