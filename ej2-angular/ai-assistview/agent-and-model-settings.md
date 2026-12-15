---
layout: post
title: Agent & Model Settings in Angular AI AssistView | Syncfusion®
description: Configure the model picker, agent modes, plans and context window indicator in the Angular AI AssistView with the models and agentModeSettings properties.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Agent and Model Settings in Angular AI AssistView

The model picker, agent modes, agent plans and the context window indicator control which model answers a prompt, how the assistant works through a task, and how the prompt input shows the size of the conversation. This page describes how to configure each of them.

## Model picker

The model picker lets users choose the AI model that answers their prompts. It is shown in the prompt input. The model selected when a prompt is sent answers that prompt.

### Configuring the available models

The [models](../api/ai-assistview#models) property sets the models offered in the model picker. Each model has an `id`, a `name`, an optional `description`, a `reasoning` flag and a `contextWindow` in tokens. When `models` is empty, the models of the providers are used.

Optional model fields also control cost display and routing:

- `pricing` sets the price per million input and output tokens. It is used for cost display and for cost limits.
- `providerId` sends requests for the model to one entry of the [providers](../api/ai-assistview#providers) property.

### Selecting the model

The [selectedModel](../api/ai-assistview#selectedmodel) property holds the `id` of the selected model. It is updated when the user picks another model. Set it to choose the model that is selected when the component loads.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/model-picker/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/model-picker/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/agent-and-model-settings/model-picker" %}

### Tracking model changes

The [modelChange](../api/ai-assistview#modelchange) event fires when the model changes.

## Agent modes

Agent modes let the user choose how the assistant handles a prompt. The mode button in the prompt input shows the built-in modes and any custom agents.

### Enabling agent modes

Set the [enable](../api/ai-assistview/agentModeSettings#enable) option of the [agentModeSettings](../api/ai-assistview#agentmodesettings) property to `true` to show the mode button. When it is `false`, the button is hidden and the assistant stays in its default behavior. The plan function stays available in the Agent and Plan modes.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/agent-modes/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/agent-modes/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/agent-and-model-settings/agent-modes" %}

### Built-in modes

The `InteractionMode` enumeration defines the built-in modes, `Ask`, `Plan` and `Agent`.

### Selecting a mode

The [selectedMode](../api/ai-assistview/agentModeSettings#selectedmode) option holds the selected mode. It accepts an `InteractionMode` value or the name of a custom agent. A custom agent name matches without regard to case, and agent ids are not accepted. The default value is `InteractionMode.Agent`.

### Adding custom agents

The [customAgents](../api/ai-assistview/agentModeSettings#customagents) option adds custom agents to the mode menu. Each agent has the following fields:

| Field | Description |
|---|---|
| `id` | Unique identifier of the agent. |
| `name` | Name shown in the menu. It is also the value that `selectedMode` accepts. A name of `Agent`, `Ask` or `Plan` replaces that built-in item. |
| `description` | Short text shown under the name. |
| `iconCss` | CSS classes for the agent's icon. The Agent mode icon is used when empty. |
| `tools` | Tool ids the agent may call. An empty list means no tools. |
| `instructions` | Instructions added for the model while the agent is selected. |

### Tracking mode changes

The [agentModeChange](../api/ai-assistview#agentmodechange) event fires when the mode changes.

## Agent plans

For multi-step work, the model keeps a plan. The plan lists the steps the assistant intends to take, and the AI AssistView shows its progress while the assistant works through it.

### Enabling plans

The [planning](../api/ai-assistview#planning) property turns on the plan function. The model then keeps a plan through the built-in `update_plan` function. Set it to `{ approval: true }` to make the assistant wait until the user approves the first plan. When the property is `null`, the provider's `planning` option is used.

### Showing plan progress

The [showPlanProgress](../api/ai-assistview#showplanprogress) property controls whether the progress of the current plan stays visible above the prompt input. It is `true` by default.

### Tracking plan changes

The [planChanged](../api/ai-assistview#planchanged) event fires when a plan is created, updated, approved, edited or rejected. Its `eventName` is `planUpdated` or `planDecision`.

## Context window

The context window indicator shows how much of the model's context window the current conversation uses. It is shown in the prompt input, so users can see when a conversation is getting long.

### Enabling the indicator

The [contextWindowSettings](../api/ai-assistview#contextwindowsettings) property configures the indicator. Its [enable](../api/ai-assistview/contextWindowSettings#enable) option shows the indicator when it is `true`, which is the default. Set it to `false` to hide the indicator.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/context-window/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/agent-and-model-settings/context-window/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/agent-and-model-settings/context-window" %}

### Setting the context window size

The size of the context window comes from the selected model. The `contextWindow` field of each entry in the [models](../api/ai-assistview#models) property sets the size for that model. For models without it, the [defaultContextWindow](../api/ai-assistview/contextWindowSettings#defaultcontextwindow) option sets the size in tokens. Its default value is `128000`.

### Warning thresholds

The indicator changes as the conversation uses more of the context window:

| Option | Default | Description |
|---|---|---|
| `warningThreshold` | `0.7` | Share of the context window (0 to 1) from which the indicator warns that the chat is getting long. |
| `nearFullThreshold` | `0.9` | Share of the context window (0 to 1) from which the chat counts as almost full. |

## Model capabilities

Some options change what the model can do. Each option overrides the same-named option of the provider when it is set, and `null` uses the provider's option.

| Property | Default | Description |
|---|---|---|
| [reasoningEffort](../api/ai-assistview#reasoningeffort) | `null` | Reasoning effort of reasoning models: `minimal`, `low`, `medium` or `high`. |
| [showReasoning](../api/ai-assistview#showreasoning) | `true` | Shows the model's reasoning summary above the answer. |
| [webSearch](../api/ai-assistview#websearch) | `null` | Lets the model search the web. Answers cite their sources. |
| [imageGeneration](../api/ai-assistview#imagegeneration) | `null` | Lets the model create images. An object is sent as the tool's own settings. |
| [maxTokens](../api/ai-assistview#maxtokens) | `null` | Maximum number of output tokens sent to the model. |
| [maxToolRounds](../api/ai-assistview#maxtoolrounds) | `null` | Maximum number of tool-call rounds per answer. The provider's value is used when `null` (default 6). |
| [topK](../api/ai-assistview#topk) | `null` | Top-K sampling value. Used by the Chrome AI provider only. |

## Related topics

- [Permission Modes](permission-modes.md) describes how users approve tool calls and change the permission mode.
- [Checkpoints](checkpoints.md) describes how to restore the state before a change.
- [Budgets and Usage](budgets-and-usage.md) describes token and cost limits.
- [Conversation History and Split View](conversation-history.md) describes how earlier conversations are kept.
- [Model Selector primitive](primitives/model-selector.md) describes the standalone model selector.
- [Agent Selector primitive](primitives/agent-selector.md) describes the standalone agent selector.
