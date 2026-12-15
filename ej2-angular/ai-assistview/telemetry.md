---
layout: post
title: Telemetry in Angular AI AssistView | Syncfusion®
description: Show response duration and token usage in the Syncfusion® Angular AI AssistView with the showResponseMetrics property and addPromptResponse details.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Telemetry in Angular AI AssistView

AI AssistView can show the response metrics under each response: the response duration and the token usage. The [showResponseMetrics](../api/ai-assistview#showresponsemetrics) property controls whether these details are shown, and it is `true` by default. Set it to `false` to hide them.

## Reporting usage and timing

The values come from your application. Pass them in the `details` argument of the [addPromptResponse](../api/ai-assistview#addpromptresponse) method, in the `usage` and `timing` fields.

The `usage` field holds the token counts of the response:

| Field | Description |
|---|---|
| `inputTokens` | Input (prompt) tokens, including the cached ones. |
| `cachedInputTokens` | Part of `inputTokens` read from the provider's prompt cache. It is not added to `inputTokens`. |
| `outputTokens` | Tokens generated in the response. |
| `reasoningTokens` | Tokens used for reasoning by the model. |
| `toolCalls` | Number of tool calls made while generating the response. |
| `estimated` | `true` when the counts are estimates rather than values reported by the provider. |

The `timing` field holds the time of the response, in milliseconds:

| Field | Description |
|---|---|
| `durationMs` | Total time taken to generate the response. |
| `ttftMs` | Time to the first token. |
| `streamMs` | Time spent streaming the response. |
| `waitMs` | Time the response waited for the user, such as approvals, questions, plans, forms or actions. It is not included in the other values. |

The following example passes usage and timing with a response and shows them under it.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/telemetry/response-metrics/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/telemetry/response-metrics/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/telemetry/response-metrics" %}

## Related topics

- [Budgets and Usage](budgets-and-usage.md) describes the token limits and the usage shown for a conversation.
- [Chain of Thoughts](chain-of-thoughts.md) describes the reasoning details of a response.
