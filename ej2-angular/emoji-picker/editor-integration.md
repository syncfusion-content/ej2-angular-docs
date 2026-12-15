---
layout: post
title: Editor integration in Angular Emoji Picker | Syncfusion
description: Learn how to connect the Syncfusion Angular Emoji Picker to a text area and insert the selected emoji at the caret position.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Editor integration in Angular Emoji Picker

The Emoji Picker does not insert the selected item by itself. Your application decides where the item goes, using the `select` event. This section shows how to insert the selected emoji at the caret position of a text area.

1. Store the caret position when the text area loses the focus, because the focus moves to the popup when it opens.
2. In the `select` event, insert `args.item.value` at the stored position with the `setRangeText` method of the text area.
3. Bind the `focusOnClose` property to `false`, and move the focus back to the text area in the `close` event, so the user can continue typing.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/editor-integration/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/editor-integration/src/main.ts %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/editor-integration/src/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/editor-integration/index" %}

> For a content editable element, store the selection `Range` instead of the caret position, and insert a text node with the emoji into the range.
