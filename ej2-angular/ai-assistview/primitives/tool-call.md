---
layout: post
title: Tool Call in Angular AI AssistView | Syncfusion®
description: Reference for the Tool Call primitive: tool name, status, input and output, approval, progress, retry and cancel for an agent's tool call in Angular.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Tool Call primitive in Angular AI AssistView

The Tool Call primitive shows one tool call made by an agent: the tool name, its status, the input it received, the output it returned, and any approval the user gave before it ran.

## When to use

Use the Tool Call primitive to show a tool call in your own interface, for example next to the response it produced. To show an action that needs the user's approval before it runs, use the [Approval Card](approval-card.md). To show every tool call of a run, use the [Agent Trace](agent-trace.md).

The example below shows a tool call that runs in four steps: it waits for approval, runs after Accept, and completes with its output. Select Accept or Reject when the approval is shown.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/tool-call/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/tool-call/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/tool-call/basic" %}

## Properties

The properties that configure the Tool Call name, status, input, output, approval and display.

| Property | Type | Default | Description |
|---|---|---|---|
| `toolName` | `string` | `''` | Name of the tool. |
| `title` | `string` | `''` | Title shown for the call. |
| `status` | `ToolCallStatus` | `Pending` | Status of the call. |
| `input` | `object` | `null` | Input the tool received. |
| `output` | `object`, `string`, `number` or `boolean` | `null` | Output the tool returned. |
| `errorText` | `string` | `''` | Error message of a failed call. |
| `approval` | `ToolCallApproval` | — | The approval given for the call: its `id`, `message`, `approved` and `reason`. |
| `serverName` | `string` | `''` | Name of the server that provides the tool. |
| `untrusted` | `boolean` | `false` | Marks the tool as untrusted. |
| `resultSummary` | `string` | `''` | Short summary of the result. |
| `progress` | `number` | `null` | Progress of the call. |
| `progressText` | `string` | `''` | Text shown with the progress. |
| `startedAt` / `durationMs` | `number` | `null` | Start time and duration of the call. |
| `expanded` | `boolean` | `false` | Whether the details are shown. |
| `expandOnApproval` / `expandOnError` / `expandOnComplete` | `boolean` | `true` / `true` / `false` | Whether the details expand at these points. |
| `allowRetry` / `allowCancel` | `boolean` | `false` | Shows the retry and cancel actions. |
| `showInput` / `showOutput` | `boolean` | `true` | Shows the input and output. |
| `redactionSettings` | `RedactionSettings` | `null` | Hides sensitive values in the input and output. |

## Events

The events that the Tool Call fires when the user approves, retries or cancels the call, or its status changes.

| Event | Fires when |
|---|---|
| `approvalResponse` | The user approves or rejects the call. |
| `retry` | The user retries the call. |
| `cancel` | The user cancels the call. |
| `expandedChange` | The details are expanded or collapsed. |
| `statusChange` | The status of the call changes. |
| `created` | The primitive has been rendered. |

## Methods

The methods that show, hide, toggle and destroy the Tool Call details.

| Method | Description |
|---|---|
| `expand()` / `collapse()` | Shows or hides the details. |
| `toggle()` | Switches between expanded and collapsed. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Approval Card](approval-card.md) asks the user to approve an action.
- [Agent Trace](agent-trace.md) shows the tool calls of a run.
- [Connectors and Skills](../connectors-and-skills.md) describes the tools that connectors provide.
