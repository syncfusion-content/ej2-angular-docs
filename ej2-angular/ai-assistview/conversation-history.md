---
layout: post
title: Conversation History in Angular AI AssistView | Syncfusion®
description: Show, store, select, branch and export conversations in the Angular AI AssistView, and open several conversations side by side in split view.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Conversation History and Split View in Angular AI AssistView

The conversation history panel lists earlier conversations, so users can start a new chat, return to a previous one or search for it. Split view opens several of these conversations side by side.

## Showing the history panel

The [showConversationHistory](../api/ai-assistview#showconversationhistory) property shows the conversation history panel when it is `true`. The default value is `false`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/conversation-history/conversation-history/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/conversation-history/conversation-history" %}

## Providing conversations

The [conversationHistory](../api/ai-assistview#conversationhistory) property holds the earlier conversations shown in the panel. The [activeConversationId](../api/ai-assistview#activeconversationid) property holds the `id` of the conversation that is open. It is updated when the user opens another conversation.

## Storing conversations

The [conversationStorage](../api/ai-assistview#conversationstorage) property sets where conversations are kept:

| Value | Description |
|---|---|
| `Memory` | Conversations are cleared when the page reloads. |
| `LocalStorage` | Conversations are kept in this browser. |
| `Auto` | Uses `LocalStorage`. This is the default. |

To keep conversations in your own storage, such as IndexedDB or a server, set the [persistenceAdapter](../api/ai-assistview#persistenceadapter) property. When it is set, `conversationStorage` is ignored. Temporary chats are never passed to the adapter.

## Managing conversations

The following methods work with conversations from code:

- `createConversation` starts a new conversation.
- `selectConversation` opens a conversation by its `id`.
- `deleteConversation` deletes one conversation.
- `deleteAllConversations` deletes all conversations.
- `exportConversation` exports a conversation.

The [allowConversationExport](../api/ai-assistview#allowconversationexport) property controls whether a conversation can be exported as Markdown or JSON from the header. The [allowTemporaryChat](../api/ai-assistview#allowtemporarychat) property controls whether users can start a temporary conversation that is not saved.

## Branching conversations

When the [allowConversationBranching](../api/ai-assistview#allowconversationbranching) property is `true`, users can branch a conversation into a new one with Branch in new chat, and list its branches. The `forkConversation` method branches a conversation from code, and `getBranches` returns the branches of the open conversation.

## Tracking conversation changes

| Event | Fires when |
|---|---|
| `conversationChanged` | A conversation is created, selected, deleted, renamed, pinned or archived. Its `action` says which. |
| `conversationSave` | A conversation is saved. |
| `conversationsCleared` | All conversations are cleared. |
| `conversationForked` | A conversation is branched into a new one. |

## Split view

Split view arranges several open conversations in panes, so they can be compared side by side. A single conversation uses the normal chat layout, and the split grid appears when a second pane is opened.

### Opening conversations side by side

Users open a conversation in a new pane by dragging it from the conversation history onto the chat area. Each pane is a conversation with its own prompt input and responses.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/conversation-history/split-view/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/conversation-history/split-view" %}

### Pane limit

A split view supports up to six panes, arranged in rows. The limit is built into the component and is not set with a property.

### Tracking view changes

The [viewChange](../api/ai-assistview#viewchange) event fires when another view is shown, including when a conversation is selected from the history panel, a new chat is started, or the view changes through [activeView](../api/ai-assistview#activeview).

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the context window indicator.
- [Budgets and Usage](budgets-and-usage.md) describes the token and cost totals of a conversation.
- [Conversation Manager primitive](primitives/conversation-manager.md) describes a standalone conversation list.
- [Custom View](custom-view.md) describes the custom views that can be shown in place of the conversation.
