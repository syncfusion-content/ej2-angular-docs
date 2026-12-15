---
layout: post
title: Approval Card in Angular AI AssistView | Syncfusion®
description: Reference for the Approval Card primitive: preview, affected items, editable fields, decisions and expiry for approving agent actions in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Approval Card primitive in Angular AI AssistView

The Approval Card asks the user to approve, edit or reject an action that an agent wants to take. It shows a preview of the action, the items it affects, the changes it would make to files, and the fields the user can edit before approving.

## When to use

Use the Approval Card before an agent makes a change that the user should review, such as sending a message, deleting data or editing a file. Pair it with the [Tool Call](tool-call.md) primitive, which shows the call once it has been approved.

## Properties

The properties that configure the Approval Card preview, affected items, files, editable fields and states.

| Property | Type | Default | Description |
|---|---|---|---|
| `preview` | `ApprovalPreview` | `{}` | Preview of the action. Its `type` is `None`, `Json`, `Command`, `Text`, `Fields` or `Diff`, and its `files` list shows the changes as diffs. |
| `affectedItems` | `ApprovalAffectedItem[]` | `[]` | Items the action affects, each with an `id`, `label`, `description`, `iconCss` and `url`. |
| `fields` | `ApprovalPreviewField[]` | `[]` | Fields shown in the preview, each with a `label`, `key` and `value`. |
| `files` | `ApprovalDiffFile[]` | `[]` | Files changed by the action, each with a `path`, `before` and `after` text. |
| `editableFields` | `ApprovalEditField[]` | `[]` | Fields the user can edit, each with a `key`, `label`, `type` (`ApprovalFieldType`), `required`, `pattern` and `placeholder`. |
| `resolvedText` | `{ [state: string]: string }` | `null` | Text shown once the card is resolved. |
| `stateIconCss` | `{ [state: string]: string }` | `null` | Icon CSS classes for each state. |

The following example asks the user to approve an email, and a simulated backend records the decision on the card.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/approval-card/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/approval-card/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/approval-card/basic" %}

## Events

The events that the Approval Card fires when the user decides, edits or the request expires.

| Event | Fires when |
|---|---|
| `decision` | The user approves, rejects or always allows the action. |
| `edit` | The user saves edits to the editable fields. |
| `expire` | The approval request expires. |
| `created` | The primitive has been rendered. |

## Methods

The methods that approve, reject, edit and destroy the Approval Card.

| Method | Description |
|---|---|
| `approve()` | Approves the action. |
| `reject(reason?)` | Rejects the action, with an optional reason. |
| `alwaysAllow()` | Approves the action and future actions of the same kind. |
| `startEdit()` | Opens the editable fields. |
| `cancelEdit()` | Closes the editable fields without saving. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Tool Call](tool-call.md) shows the tool call that the approval is for.
- [Agent and Model Settings](../agent-and-model-settings.md) describes plan approval.
