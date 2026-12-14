---
layout: post
title: Agent Activity in Angular AI AssistView | Syncfusion®
description: Reference for the Agent Activity primitive: status, steps, progress, pause, resume, stop and retry controls for showing a running agent in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Agent Activity primitive in Angular AI AssistView

The Agent Activity primitive shows what an agent is doing: its status, the steps it has completed or has left, the progress of the run and the controls to pause, resume, stop or retry it.

## When to use

Use the Agent Activity primitive to show a long-running agent run in your own interface, or alongside the AI AssistView. It shows the run's state; use the [Agent Trace](agent-trace.md) primitive to inspect every operation the run made.

## Properties

The properties that configure the Agent Activity status, steps, progress and controls.

| Property | Type | Default | Description |
|---|---|---|---|
| `agentName` | `string` | `''` | Name of the agent. |
| `agentIconCss` | `string` | `''` | Icon CSS classes of the agent. |
| `runId` | `string` | `''` | Id of the run. |
| `status` | `ExecutionStatus` | `Queued` | Status of the run. |
| `waitReason` | `WaitReason` | `null` | Why the run is waiting. |
| `waitMessage` | `string` | `''` | Message shown while the run waits. |
| `activity` | `string` | `''` | Current activity text. |
| `errorText` | `string` | `''` | Error message of a failed run. |
| `queuePosition` / `queueLength` | `number` | `null` | Position of the run in the queue and the queue length. |
| `steps` | `AgentActivityStep[]` | `[]` | Steps of the run. Each step has an `id`, `label`, `detail`, `status` (`AgentStepStatus`) and `durationMs`. |
| `progress` | `number` | `null` | Progress of the run. |
| `progressText` | `string` | `''` | Text shown with the progress. |
| `layout` | `Card` or `Compact` | `Card` | How the activity is laid out. |
| `expanded` | `boolean` | `null` | Whether the steps are expanded. |
| `allowPause` | `boolean` | `false` | Shows the pause control. |
| `allowStop` | `boolean` | `false` | Shows the stop control. |

The following example simulates an agent run in which the application sets the status and steps, and the pause, resume, stop and retry controls raise their events.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-activity/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-activity/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/agent-activity/basic" %}

## Events

The events that the Agent Activity fires when the user controls the run or its state changes.

| Event | Fires when |
|---|---|
| `pause` | The user pauses the run. |
| `resume` | The user resumes the run. |
| `stop` | The user stops the run. |
| `retry` | The user retries the run. |
| `review` | The user asks to review the run. |
| `statusChange` | The status of the run changes. |
| `expandedChange` | The steps are expanded or collapsed. |
| `opened` / `closed` | The activity is opened or closed. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open, expand, measure and destroy the Agent Activity.

| Method | Description |
|---|---|
| `open()` / `close()` | Opens or closes the activity. |
| `expand()` / `collapse()` | Expands or collapses the steps. |
| `elapsedMs()` | Returns the elapsed time of the run in milliseconds. |
| `progressBarValue()` | Returns the value shown by the progress bar. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Agent Trace](agent-trace.md) shows the operations of a run.
- [Agent and Model Settings](../agent-and-model-settings.md) describes the agents the AI AssistView can run.
