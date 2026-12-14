---
layout: post
title: Agent Trace in Angular AI AssistView | Syncfusion®
description: Reference for the Agent Trace primitive: spans, filters, selection, expansion and scrolling for inspecting agent runs in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Agent Trace primitive in Angular AI AssistView

The Agent Trace primitive shows the operations of an agent run as a tree of spans. Each span records a step such as a model call, a tool call or passing control to another agent, with its status, timing, tokens and cost.

## When to use

Use the Agent Trace when developers or reviewers need to inspect how a run reached its result, for example to find a failed span. Use the [Agent Activity](agent-activity.md) primitive to show the run's progress to end users.

## Properties

The properties that configure the Agent Trace spans, filters, selection and display.

| Property | Type | Default | Description |
|---|---|---|---|
| `traceId` | `string` | `''` | Id of the trace. |
| `title` | `string` | `''` | Title shown above the trace. |
| `spans` | `AgentTraceSpan[]` | `[]` | Spans of the trace. Each span has an `id`, `parentId`, `name`, `kind` (`AgentTraceSpanKind`), `status` (`ExecutionStatus`), `startTime`, `endTime`, `input`, `output`, `errorText`, `model`, `provider`, `inputTokens`, `outputTokens`, `cost`, `agentName`, `targetAgentName`, `approval`, `approvedBy` and `attributes`. |
| `expandedSpanIds` | `string[]` | `null` | Ids of the expanded spans. |
| `kindFilter` | `AgentTraceSpanKind[]` | `null` | Span kinds shown. |
| `statusFilter` | `ExecutionStatus[]` | `null` | Span statuses shown. |
| `selectedSpanId` | `string` | `''` | Id of the selected span. |
| `live` | `boolean` | `false` | Whether the trace is updated while the run continues. |
| `loading` | `boolean` | `false` | Whether the trace is loading. |
| `currency` | `string` | `USD` | Currency shown with costs. |
| `kindIconCss` / `statusIconCss` | `{ [key: string]: string }` | `null` | Icon CSS classes for span kinds and statuses. |

The following example renders a completed run with model, tool, approval and handoff spans.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-trace/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-trace/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/agent-trace/basic" %}

## Events

The events that the Agent Trace fires when spans, filters or the trace status change.

| Event | Fires when |
|---|---|
| `spanSelect` | The user selects a span. |
| `spanExpand` | A span is expanded or collapsed. |
| `filterChange` | The kind or status filter changes. |
| `traceStatusChange` | The status of the trace changes. |
| `created` | The primitive has been rendered. |

## Methods

The methods that add, select, expand, scroll to and destroy spans in the Agent Trace.

| Method | Description |
|---|---|
| `upsertSpans(spans)` | Adds or updates spans. |
| `selectSpan(id)` | Selects a span. |
| `expandAll()` / `collapseAll()` | Expands or collapses all spans. |
| `nextError()` | Moves the selection to the next span with an error. |
| `scrollToSpan(id)` | Scrolls a span into view. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Agent Activity](agent-activity.md) shows the progress of a run.
- [Tool Call](tool-call.md) shows a single tool call.
