---
layout: post
title: Permission Modes in Angular AI AssistView | Syncfusion®
description: Let users approve and edit tool calls, answer questions and choose a permission mode in the Angular AI AssistView with enablePermissionMode and askUser.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Permission Modes in Angular AI AssistView

Permission modes let the user stay in control while the assistant acts. The assistant can ask the user for input, and users decide when a tool may run, whether they can change the arguments of a tool call before it runs, and how much the assistant may do without asking.

## Permission mode

The permission mode decides which tool actions run without asking. When the [enablePermissionMode](../api/ai-assistview#enablepermissionmode) property is `true`, a permission button is shown at the right end of the message composer's toolbar. The default value is `false`.

The button offers three modes:

| Mode | Runs without asking | Asks before |
|---|---|---|
| Auto | Read and write actions. | Destructive actions. |
| Manual | Read actions. | Write and destructive actions. |
| Bypass | Read, write and destructive actions. | Nothing. |

Each tool belongs to one effect: `read`, `write` or `destructive`. The mode applies to the effect of each tool call.

The following example turns on the permission button.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/permission-modes/permission-mode/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/permission-modes/permission-mode/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/permission-modes/permission-mode" %}

### Permission for each connector tool

Each connector tool has its own permission, set in the Skills & connectors view: use the connector default, or set the tool to allow, ask or block. The permission of a tool takes effect before the permission mode is applied. See [Connectors and Skills](connectors-and-skills.md) for how connectors and their tools are configured.

## Tool approval

When a tool call needs approval, the AI AssistView asks the user to approve it before the tool runs. The [toolApproval](../api/ai-assistview#toolapproval) event fires for each approval decision, so your application can record it.

### Editing tool arguments

The [allowToolArgumentEditing](../api/ai-assistview#allowtoolargumentediting) property controls whether users can change the arguments of a tool call before they approve it. The default value is `true`.

## Clarifying questions

The assistant can ask the user a question with choices before it continues. The [askUser](../api/ai-assistview#askuser) property controls whether the model can ask these questions. It is set to `null` by default, which uses the provider's `askUser` option. A value set here overrides that option.

The [questionAnswered](../api/ai-assistview#questionanswered) event fires when the user answers or skips a question. Its payload contains the `questionId`, the `selected` choice, the `labels`, the `text` of a free answer, and `skipped`.

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes plan approval, which is another point where the user decides how the assistant proceeds.
- [Checkpoints](checkpoints.md) describes how to restore the state before a change.
- [Tool Call primitive](primitives/tool-call.md) describes a standalone tool call view.
- [Approval Card primitive](primitives/approval-card.md) describes a standalone approval card.
