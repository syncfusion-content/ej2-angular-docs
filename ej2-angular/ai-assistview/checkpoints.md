---
layout: post
title: Checkpoints in Angular AI AssistView | Syncfusion®
description: Show restore points in Angular AI AssistView responses and restore conversation state with showCheckpoints, restoreCheckpoint and checkpointRestore.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Checkpoints in Angular AI AssistView

A checkpoint is a restore point saved during a conversation, for example before the assistant edits a document. Checkpoints let users undo a change: when they choose Restore, the state recorded at that point is brought back.

## Showing checkpoints

The [showCheckpoints](../api/ai-assistview#showcheckpoints) property shows checkpoints in responses, with a Restore action. It is `false` by default.

This example records a checkpoint before the README is edited, so the user can choose Restore to put the previous text back.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/checkpoints/restore-edit/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/checkpoints/restore-edit" %}

## Restoring a checkpoint

Users restore a checkpoint with the Restore action in a response. Code can do the same with the [restoreCheckpoint](../api/ai-assistview#restorecheckpoint) method, which takes the checkpoint id and returns a promise that resolves to `true` when the checkpoint is restored.

## Reviewing proposed changes

Before a checkpoint is restored, the [checkpointRestore](../api/ai-assistview#checkpointrestore) event fires. Undo your own changes in this event, or in the provider's `restoreCheckpoint`. Set `cancel` to keep the current state.

When the user accepts or rejects a proposed change, the [diffDecision](../api/ai-assistview#diffdecision) event fires with the `messageId`, the `diffId`, the `accepted` flag and the path of the file.

## Related topics

- [Agent and Model Settings](agent-and-model-settings.md) describes the plans whose steps can change files.
- [Methods](methods.md) lists the other public methods of the AI AssistView.
- [Events](events.md) lists the other events of the AI AssistView.
