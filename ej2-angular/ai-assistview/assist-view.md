---
layout: post
title: Assist View in Angular AI AssistView | Syncfusion®
description: Configure the prompt input area of Angular AI AssistView with placeholder text and default text for guided conversations.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Assist View in Angular AI AssistView

## Setting prompt text

The [prompt](https://ej2.syncfusion.com/angular/documentation/api/ai-assistview#prompt) property allows you to define initial or default text that appears in the prompt input area. This property is useful for pre-filling the input with context or guidance for users.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptText/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptText/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/promptText" %}

## Setting prompt placeholder

The [promptPlaceholder](../api/ai-assistview#promptplaceholder) property defines the placeholder text displayed in the prompt textarea when it's empty. The default placeholder text is `Ask anything...`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptPlaceholder/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptPlaceholder/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/promptPlaceholder" %}

## Prompt-response collection

The [prompts](../api/ai-assistview#prompts) property enables you to initialize the component with pre-configured conversation data or retrieve the complete history of user interactions.

> The [prompts](../api/ai-assistview#prompts) collection automatically stores all user inputs and corresponding AI responses generated during the session, providing a complete conversation history that can be accessed programmatically.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/prompts/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/prompts/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/prompts" %}

### Update response as markdown

The AI AssistView supports rendering responses as **Markdown** content, which is automatically converted to HTML using the built-in [Markdown Converter](https://ej2.syncfusion.com/angular/documentation/markdown-editor/markdown-preview). When you pass markdown-formatted text in the response, it will be displayed as formatted HTML in the AI AssistView. The streaming of markdown content happens seamlessly with built-in support for dynamic rendering.

You can use markdown syntax like **bold**, *italic*, headings, lists, code blocks, and links to format your responses.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/markdown-prompt/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/markdown-prompt/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/markdown-prompt" %}

## Prompt history recall

Users can keep typing while the assistant is responding. Their messages wait in a queue, or join the running response, and users can recall earlier prompts with the keyboard.

### Message queue

The [allowMessageQueue](../api/ai-assistview#allowmessagequeue) property controls whether messages sent while a response runs wait in a queue. They are sent when the response completes. The default value is `true`. When it is `false`, a message sent while a response runs is not queued: it stays in the input, and the user sends it after the response finishes.

The [messageQueued](../api/ai-assistview#messagequeued) event fires when a message is queued. Its payload contains the `queueId`, the `text` and the `position` in the queue.

The `clearQueue` method removes the queued messages of the open conversation.

### Steering a running response

The [steering](../api/ai-assistview#steering) property controls whether messages sent while a response runs join it at the next model turn. It is `null` by default, which uses the provider's `steering` option, and that option is on by default. The `allowMessageQueue` property decides what happens to messages that do not join the response.

The [steerRequest](../api/ai-assistview#steerrequest) event fires when the user sends a message to the running response. It is used with your own back end. Without a handler for this event, such messages are queued.

### Recalling earlier prompts

Users recall earlier prompts with the arrow keys, like a terminal:

- Press ↑ in an empty input to show the previous prompt. While a prompt is shown, ↑ moves to earlier prompts when the cursor is at the start of the input.
- Press ↓ while a prompt is shown, with the cursor at the end of the input, to move to the next prompt.
- Press ↓ after the newest prompt to restore the draft that was being typed.

Typing ends recall. This behavior is built in and has no property.

### Limiting prompt length

The [promptMaxLength](../api/ai-assistview#promptmaxlength) property sets the longest prompt, in characters, that can be sent. A longer text shows a message, and the Send button stays disabled. The default value of `0` uses the server's limit, or 32000 characters when the server sets none.

## Configuring prompt suggestions

The [promptSuggestions](../api/ai-assistview#promptsuggestions) property provides users with helpful suggestions that can appear initially or on-demand. These suggestions help users formulate better prompts and discover available functionality, enhancing the overall user experience.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptSuggestions/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptSuggestions/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/promptSuggestions" %}

### Customizing suggestions header

The [promptSuggestionsHeader](../api/ai-assistview#promptsuggestionsheader) property allows you to set a descriptive header text that appears above the prompt suggestions.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptSuggestionsHeader/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptSuggestionsHeader/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/promptSuggestionsHeader" %}

## Customizing user avatar appearance

The [promptIconCss](../api/ai-assistview#prompticoncss) property enables customization of the user avatar icon that appears alongside user prompts.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptIconCss/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/promptIconCss/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/promptIconCss" %}

## Adding assistant icon

The [assistantIcon](../api/ai-assistview#assistanticon) property allows customization of the AI assistant icon that appears alongside AI responses. It accepts an image URL or icon CSS classes. When empty, the default AI AssistView icon is shown.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/responseIconCss/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/responseIconCss/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/responseIconCss" %}

## Show or hide clear button

The [showClearButton](../api/ai-assistview#showclearbutton) property controls the visibility of the clear button in the prompt input area. By default, its value is `false`, When the clear button is clicked, only the current prompt text is cleared, while the conversation history remains intact.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/showClearButton/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/showClearButton/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/showClearButton" %}

## Enable scroll to bottom icon

You can use the [enableScrollToBottom](../api/ai-assistview#enablescrolltobottom) property to show or hide the scroll-to-bottom indicator. By default, this property is `true`. When enabled, a floating icon/button appears when the user scrolls away from the bottom of the conversation. Clicking this icon smoothly scrolls the view to the bottom to display the latest response.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/assist-view/scroll-to-bottom/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/assist-view/scroll-to-bottom/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/assist-view/scroll-to-bottom" %}

## Related topics

- [Agent and model settings](./agent-and-model-settings)
- [Budgets and usage](./budgets-and-usage)
- [Checkpoints](./checkpoints)
- [Citations](./citations)
- [Connectors and skills](./connectors-and-skills)
- [Conversation history](./conversation-history)
- [File preview](./file-preview)
- [Math equations](./math-equations)
- [Mermaid diagrams](./mermaid-diagrams)
- [Permission modes](./permission-modes)
- [Quote reply](./quote-reply)
- [Voice mode](./speech/voice-mode)
