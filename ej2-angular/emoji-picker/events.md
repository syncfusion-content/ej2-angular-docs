---
layout: post
title: Events in Angular Emoji Picker | Syncfusion
description: Learn about the events of the Syncfusion Angular Emoji Picker, such as select, search, beforeOpen, and beforeClose, and how to handle them.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Events in Angular Emoji Picker

This section describes the events that are triggered by the Emoji Picker.

| Name | Arguments | Description |
|---|---|---|
| [`created`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#created) | `Event` | Triggers when the Emoji Picker is rendered. |
| [`beforeOpen`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#beforeopen) | `EmojiPickerBeforeOpenCloseEventArgs` | Triggers before the popup opens. Set `cancel` to `true` to prevent it from opening. |
| [`open`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#open) | `EmojiPickerOpenCloseEventArgs` | Triggers after the popup opens. |
| [`beforeClose`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#beforeclose) | `EmojiPickerBeforeOpenCloseEventArgs` | Triggers before the popup closes. Set `cancel` to `true` to prevent it from closing. |
| [`close`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#close) | `EmojiPickerOpenCloseEventArgs` | Triggers after the popup closes. |
| [`select`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#select) | `EmojiSelectEventArgs` | Triggers when an item is selected. Set `cancel` to `true` to keep the popup open and not add the item to the recent emojis. |
| [`search`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#search) | `EmojiSearchEventArgs` | Triggers when the search text changes. |
| [`destroyed`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#destroyed) | `Event` | Triggers when the Emoji Picker is destroyed. |

## Event arguments

**EmojiSelectEventArgs**

| Name | Type | Description |
|---|---|---|
| `item` | `EmojiPickerItemModel` | The selected item. |
| `element` | `HTMLElement` | The element of the selected item. |
| `source` | `'Category'` \| `'Recent'` \| `'Search'` | Where the item was selected: a category, the recent emojis, or the search results. |
| `event` | `Event` | The event that selected the item. |
| `cancel` | `boolean` | Set to `true` to cancel the selection. |

**EmojiPickerBeforeOpenCloseEventArgs**

| Name | Type | Description |
|---|---|---|
| `element` | `HTMLElement` | The popup element. |
| `event` | `Event` | The event that opens or closes the popup. |
| `cancel` | `boolean` | Set to `true` to cancel the action. |

**EmojiPickerOpenCloseEventArgs**

| Name | Type | Description |
|---|---|---|
| `element` | `HTMLElement` | The popup element. |

**EmojiSearchEventArgs**

| Name | Type | Description |
|---|---|---|
| `query` | `string` | The search text. |
| `items` | `EmojiPickerItemModel[]` | The items that match the search text. |

The following example shows how to handle the events of the Emoji Picker.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/events/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/events/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/events/index" %}
