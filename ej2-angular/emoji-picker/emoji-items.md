---
layout: post
title: Emoji items and categories in Angular Emoji Picker | Syncfusion
description: Learn how to use the built-in emoji set, provide custom emoji items, group them into categories, and show a flat grid in the Syncfusion Angular Emoji Picker.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Emoji items and categories in Angular Emoji Picker

The Emoji Picker shows a palette of items in a popup. You can use the built-in emoji set or provide your own items through the [`items`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#items) property.

## Built-in emoji set

When the `items` property is not set or is empty, the Emoji Picker uses its built-in emoji set. The built-in items are grouped into the following categories:

* Smileys & People
* Animals & Nature
* Food & Drink
* Activities
* Travel & Places
* Objects
* Symbols

The category toolbar at the top of the popup shows one button for each category. Selecting a button scrolls the palette to that category, and the active button is updated as you scroll through the palette.

## Custom items

To show your own items, bind the [`items`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#items) property to a list of objects with the following fields:

| Field | Type | Description |
|---|---|---|
| `value` | `string` | The emoji or character that is shown in the palette and returned when the item is selected. |
| `name` | `string` | The name of the item. It is used as the tooltip, as the accessible name, and to search for the item. |
| `keywords` | `string[]` | Additional words used to search for the item. |
| `groupBy` | `string` | The name of the category the item belongs to. |

Items that have the same `groupBy` value are shown together in one category, in the order in which the categories first appear in the list.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/custom-items/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/custom-items/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/custom-items/index" %}

> When the `groupBy` value matches the name of a built-in category, such as `Food & Drink`, the category toolbar uses the built-in icon of that category. Otherwise, the default emoji icon is used.

## Flat grid without categories

When none of the items has a `groupBy` value, the items are shown in one flat grid without the category toolbar. This is useful for a short list of quick reactions.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/flat-items/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/flat-items/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/flat-items/index" %}

> When only some of the items have a `groupBy` value, the items without a category are shown in a localized **Other** category.

## Special characters

The items are not limited to emojis. You can use any character, such as currency symbols or arrows, as the `value` of an item. This lets you use the Emoji Picker as a special character picker.

## See also

* [Search](./search)
* [Recently used emojis](./recent-emojis)
* [Item template](./template)
