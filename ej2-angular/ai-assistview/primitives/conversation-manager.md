---
layout: post
title: Conversation Manager in Angular AI AssistView | Syncfusion®
description: Reference for the Conversation Manager primitive: conversations, sections, search, branches, import and export, with events and methods in Angular applications.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Conversation Manager primitive in Angular AI AssistView

The Conversation Manager is a standalone primitive that lists conversations in a sidebar. It groups them into sections such as Pinned, Recents and Archived, supports search, renaming, pinning, archiving, deleting and branching, and can import and export conversations.

## When to use

Use the Conversation Manager when you build your own conversation list or sidebar. For the conversation history of the AI AssistView, see [Conversation History](../conversation-history.md).

The example below shows the Conversation Manager as a sidebar. Select a conversation, create a new one, or rename, pin, archive or delete one. Select the Chats button to open the sidebar on a small screen.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/primitives/conversation-manager/basic/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/primitives/conversation-manager/basic" %}

## Properties

The properties that configure the Conversation Manager conversations, search, navigation, actions and formats.

| Property | Type | Default | Description |
|---|---|---|---|
| `conversations` | `ConversationItem[]` | `[]` | Conversations listed. Each has an `id`, `title`, `preview`, `createdAt`, `updatedAt`, `pinned`, `archived`, `temporary`, `running`, `parentId`, `branchLabel`, `messageCount` and `iconCss`. |
| `searchResults` | `ConversationSearchResult[]` | `null` | Results of the current search. |
| `expandedBranches` | `string[]` | `[]` | Ids of the expanded branches. |
| `actions` | `ConversationManagerAction[]` | `['Pin', 'Rename', 'Branch', 'Export', 'Archive', 'Restore', 'Delete']` | Actions offered for each conversation. |
| `navItems` | `ConversationNavItem[]` | `[]` | Navigation items shown in the sidebar. |
| `footerItems` | `ConversationFooterItem[]` | `[]` | Items shown in the sidebar footer. |
| `menuItems` | `ConversationFooterMenuItem[]` | `[]` | Items of the footer menu. |
| `importFormats` / `exportFormats` | `string[]` | `['.json']` / `['Markdown', 'Json']` | Formats offered for import and export. |

## Events

The events that the Conversation Manager fires when users select, change, search or import conversations.

| Event | Fires when |
|---|---|
| `select` | The user selects a conversation. |
| `create` | The user creates a conversation. |
| `rename` | The user renames a conversation. |
| `pin` / `archive` | The user pins or archives a conversation. |
| `restore` | The user restores an archived conversation. |
| `delete` / `deleteCommit` | The user deletes a conversation, and the deletion is confirmed. |
| `branch` | The user branches a conversation. |
| `search` | The user searches the conversations. |
| `sectionToggle` | A section is expanded or collapsed. |
| `import` / `export` | The user imports or exports a conversation. |
| `openChange` | The sidebar opens or closes. |
| `navItemClick` / `footerItemClick` | The user clicks a navigation or footer item. |
| `created` | The primitive has been rendered. |

## Methods

The methods that show, search, rename and destroy the Conversation Manager sidebar and its items.

| Method | Description |
|---|---|
| `show()` / `hide()` | Shows or hides the sidebar. |
| `toggle(isInteracted?)` | Toggles the sidebar. |
| `focusSearch()` / `clearSearch()` | Focuses or clears the search box. |
| `scrollToItem(id)` | Scrolls a conversation into view. |
| `startRename(id)` | Starts renaming a conversation. |
| `openImport()` | Opens the import dialog. |
| `destroy()` | Removes the primitive and its event handlers. |

## Related topics

- [Conversation History](../conversation-history.md) describes the conversation history of the AI AssistView.
