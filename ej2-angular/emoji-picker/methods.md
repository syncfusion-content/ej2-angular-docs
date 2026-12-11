---
layout: post
title: Methods in Angular Emoji Picker | Syncfusion
description: Learn about the methods of the Syncfusion Angular Emoji Picker to open, close, and focus it, and to add recently used emojis.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Methods in Angular Emoji Picker

The following methods are available in the Emoji Picker.

| Method | Description |
|---|---|
| [`show`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#show) | Opens the popup. |
| [`hide`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#hide) | Closes the popup. |
| [`toggle`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#toggle) | Opens the popup when it is closed, and closes it when it is open. |
| [`isOpen`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#isopen) | Returns `true` when the popup is open. |
| [`focusIn`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#focusin) | Sets the focus to the Emoji Picker. |
| [`recordRecent`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#recordrecent) | Adds an item to the recently used emojis. |
| [`destroy`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#destroy) | Removes the Emoji Picker and its popup from the page. |

The following example opens and closes the popup with the `show`, `hide`, and `toggle` methods.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/methods/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/methods/src/main.ts %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/methods/src/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/methods/index" %}
