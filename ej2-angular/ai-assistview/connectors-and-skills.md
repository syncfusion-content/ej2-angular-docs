---
layout: post
title: Connectors and Skills in Angular AI AssistView | Syncfusion®
description: Give the Angular AI AssistView access to connectors, skills and MCP servers with the connectors, skills and mcpServers properties, and mention them.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Connectors and Skills in Angular AI AssistView

Connectors are groups of tools that the assistant can use, such as a search service or a company system. Skills are reusable sets of instructions the user can add to a prompt. Remote MCP servers provide tools over the Model Context Protocol. The AI AssistView brings these together in the prompt input: users type `@` to pick connectors and `/` to pick skills, and they manage them in the Skills & connectors view.

## Configuring connectors

The [connectors](../api/ai-assistview#connectors) property sets the connectors the assistant can use. They appear in the `@` menu and in the Skills & connectors view, where users enable them and set tool permissions. Each connector has an `id`, a `name`, a `description`, a `status`, its `tools` and an `enabled` flag. A connector that is a remote MCP server also has a `serverUrl`. When `connectors` is empty, the connectors of the provider are used.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/connectors/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/connectors-and-skills/connectors" %}

## Configuring skills

The [skills](../api/ai-assistview#skills) property sets the skills offered with `/` in the prompt input. Each skill has an `id`, a `name`, a `description` and the `instructions` added for the model when the skill is used.

## Mentioning connectors and skills

Typing `@` in the prompt input opens the list of connectors, and typing `/` opens the list of skills. A selected skill adds its instructions to the prompt.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/connectors-and-skills/skills-and-mentions/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/connectors-and-skills/skills-and-mentions" %}

The [promptRequest](../api/ai-assistview#promptrequest) event passes the mentions of the prompt in the `mentions` field of its arguments, as a list of the mentioned item ids. Use it to add context for the mentioned connectors or skills when you send the prompt to your AI service.

The [promptPlaceholder](../api/ai-assistview#promptplaceholder) property sets the text shown in an empty prompt input. Use it to tell users that `@` and `/` are available.

## Connecting remote MCP servers

The [mcpServers](../api/ai-assistview#mcpservers) property lists remote MCP servers the model can use. Each server has an `id`, a `name`, a `url`, a `description`, an `authorization` value and `headers`. When it is set, it replaces the `mcpServers` option of the provider. Providers that support MCP servers, such as the OpenAI provider, use this option.

## Letting users add their own servers

When the [allowCustomConnectors](../api/ai-assistview#allowcustomconnectors) property is `true`, users can add their own remote MCP servers in the Skills & connectors view. The provider must support MCP for this option to work.

The [customConnectorAdd](../api/ai-assistview#customconnectoradd) event fires when a user adds a remote MCP server and the provider has no `connect` method. The connector is listed unless the event is canceled.

## Related topics

- [Tool Call](primitives/tool-call.md) shows a single tool call made by the assistant.
- [Permission Modes](permission-modes.md) describes the permissions and approvals that apply to connector tools.
- [Agent and Model Settings](agent-and-model-settings.md) describes the agent modes that use these tools.
- [Generative UI](generative-ui.md) describes tools that the assistant can register.
- [Assist View](assist-view.md) describes the prompt input settings.
