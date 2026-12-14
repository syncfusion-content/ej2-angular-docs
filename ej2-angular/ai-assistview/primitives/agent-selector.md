---
layout: post
title: Agent Selector in Angular AI AssistView | Syncfusion®
description: Reference for the Agent Selector primitive: agents, tools, mode, display, properties, events and methods for choosing an agent in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Agent Selector primitive in Angular AI AssistView

The Agent Selector is a standalone primitive that lists agents, shows whether each is available, and lets the user select one or delegate a task to it. It is the building block behind the agent modes of the AI AssistView.

## When to use

Use the Agent Selector when your application offers a choice of agents outside the AI AssistView, or when you need to delegate a task to an agent from your own interface. Use [Agent and Model Settings](../agent-and-model-settings.md) when the AI AssistView should manage the modes for you.

## Properties

The properties that configure the Agent Selector agents, selection, display and search.

| Property | Type | Default | Description |
|---|---|---|---|
| `agents` | `AgentOption[]` | `[]` | Agents offered in the selector. |
| `value` | `string` | `''` | The id of the selected agent. |
| `mode` | `Select` or `Delegate` | `Select` | Whether the selector only selects an agent or also delegates a task. |
| `display` | `Dropdown` or `List` | `Dropdown` | How the agents are shown. |
| `unavailableAgents` | `UnavailableAgentsMode` | `Disable` | How agents that are not available are shown. |
| `searchable` | `boolean` | `false` | Whether users can search the list. |
| `groupByCategory` | `boolean` | `false` | Whether agents are grouped by their `category`. |

Each `AgentOption` has an `id`, `name`, `role`, `description`, `instructions`, `model`, icon properties, `category`, `capabilities`, `tools` (`AgentTool` items with a `name` and `description`), `availability`, `availabilityText`, `lockedReason`, `hidden` and `keywords`.

The following example lists three agents, and the application stores the selected agent from the `change` event.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/agent-selector/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/agent-selector/basic" %}

## Events

The events that the Agent Selector fires when users select, delegate or open the agent list.

| Event | Fires when |
|---|---|
| `change` | The user selects another agent. |
| `delegate` | The user delegates a task to an agent (in `Delegate` mode). |
| `unavailableSelect` | The user chooses an agent that is not available. |
| `beforeOpen` | The agent list is about to open. |
| `opened` | The agent list has opened. |
| `closed` | The agent list has closed. |
| `created` | The primitive has been rendered. |

## Methods

The methods that open and close the Agent Selector, read the selected agent and delegate tasks.

| Method | Description |
|---|---|
| `open()` | Opens the agent list. |
| `close()` | Closes the agent list. |
| `getSelectedAgent()` | Returns the selected `AgentOption`. |
| `delegateTask(task?)` | Delegates a task to the selected agent. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Agent and Model Settings](../agent-and-model-settings.md) describes the agent modes of the AI AssistView.
- [Agent Trace primitive](agent-trace.md) shows the work an agent did.
