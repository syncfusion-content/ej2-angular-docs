---
layout: post
title: Budgets and Usage in Angular AI AssistView | Syncfusion®
description: Limit tokens and cost per response and conversation in the Angular AI AssistView with the budgetSettings property and the budgetExceeded event.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Budgets and Usage in Angular AI AssistView

Budgets set limits on the tokens and cost that the assistant can use. They protect your application from long or expensive responses, and users see a warning before a limit is reached. Usage shows how many tokens and how much cost a conversation has used so far.

## Setting limits

The [budgetSettings](../api/ai-assistview#budgetsettings) property sets the limits. A value of `0` means no limit.

| Option | Default | Description |
|---|---|---|
| `maxResponseTokens` | `0` | Output plus reasoning tokens of one response. The response stops when it reaches this value. |
| `maxResponseCost` | `0` | Cost of one response. The response stops when it reaches this value. |
| `maxConversationTokens` | `0` | Tokens of a conversation. Sending is blocked when it reaches this value. |
| `maxConversationCost` | `0` | Cost of a conversation. Sending is blocked when it reaches this value. |
| `warnAt` | `0.8` | Share of a limit (0 to 1) at which a warning is shown. |
| `currency` | `$` | Currency symbol shown with costs. |

Cost is calculated from the `pricing` of the selected model, which is set in the [models](../api/ai-assistview#models) property.

## Tracking budget events

The [budgetExceeded](../api/ai-assistview#budgetexceeded) event fires when a token or cost limit is reached. Its payload contains the `scope` (`response` or `conversation`), the `kind` of limit, the `used` amount and the `limit`.

## Reading conversation usage

The `getConversationUsage` method returns the usage of the open conversation as `inputTokens`, `outputTokens`, `totalTokens`, `cost` and `responses`.

## Showing response metrics

The [showResponseMetrics](../api/ai-assistview#showresponsemetrics) property shows the response duration and token usage under each response. It is `true` by default.

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the pricing and context window of each model.
- [Conversation History and Split View](conversation-history.md) describes the conversations whose usage is counted.
