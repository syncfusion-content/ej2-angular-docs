---
layout: post
title: Quote Reply in Angular AI AssistView | Syncfusion®
description: Let users quote part of an AI response in their next prompt in the Angular AI AssistView, and set or clear the quote from code with the setQuotedText method.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Quote Reply in Angular AI AssistView

Quote reply lets users reply to a specific part of an AI response. The user selects text in an answer and chooses the quote action, or presses Alt+Q. The selected text is then quoted in the prompt input, so the next prompt refers to that part of the conversation and the model can respond to it directly.

## Quoting a response

When the user selects text in an assistant answer and chooses Quote in reply, the text is placed in the prompt as a quote. The user can then add their own question and send the prompt. Quotes longer than 800 characters are shortened, and the shortened part ends with an ellipsis (`…`).

This example answers a question about quote reply, which the user can then quote in their next prompt.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/quote-reply/quote-in-reply/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/quote-reply/quote-in-reply" %}

## Setting the quote from code

The [setQuotedText](../api/ai-assistview#setquotedtext) method sets or clears the quote in reply. It takes the quoted text, or `null` to clear the quote, and an optional `sourceMessageId`. When the source message id is given, the quote links back to the answer it comes from.

## Using quote reply with plans

Quote reply is used with agent plans. A quoted answer can become the basis of a plan that the user approves, edits or rejects before the assistant works through it. See [Agent and Model Settings](agent-and-model-settings.md).

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the plans that a quoted answer can start.
- [Methods](methods.md) lists the other public methods of the AI AssistView.
- [Prompt Input primitive](primitives/prompt-input.md) describes the standalone prompt input API.
