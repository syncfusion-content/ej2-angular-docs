---
layout: post
title: Popup in Angular Emoji Picker | Syncfusion
description: Learn how to set the size and position of the Syncfusion Angular Emoji Picker popup, open it from a custom trigger, and control the focus when it closes.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Popup in Angular Emoji Picker

The Emoji Picker shows its palette in a popup that opens below the Emoji Picker button. This section explains how to customize the popup.

## Popup size

The [`popupWidth`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#popupwidth) and [`popupHeight`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#popupheight) properties set the size of the popup. The value can be a number in pixels or a string with a valid CSS unit. The default value `auto` uses the size defined by the theme.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/popup-size/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/popup-size/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/popup-size/index" %}

> When the popup is too narrow to show all the category buttons, the category toolbar becomes scrollable.

## Open the popup from a custom trigger

By default, the Emoji Picker renders a button that opens and closes the popup. To use your own element instead:

* Bind the [`showButton`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#showbutton) property to `false` to not render the built-in button.
* Bind the [`relateTo`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#relateto) property to the element, or a CSS selector of the element, relative to which the popup is positioned.
* Call the [`toggle`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#toggle), [`show`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#show), or [`hide`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#hide) methods from your element.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/custom-trigger/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/custom-trigger/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/custom-trigger/index" %}

> Clicking the `relateTo` element does not close the popup as an outside click, so the custom trigger can toggle the popup.

## Focus when the popup closes

By default, the focus moves back to the Emoji Picker element when the popup closes. To keep the focus where it is, or to move it to another element in the [`close`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#close) event, bind the [`focusOnClose`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#focusonclose) property to `false`.

## When the popup closes

The popup closes in the following cases:

* An item is selected, unless the `select` event is canceled.
* The <kbd>Esc</kbd> key is pressed.
* The user clicks outside the popup and the Emoji Picker.
* The Emoji Picker button is clicked again, or the [`hide`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#hide) or [`toggle`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#toggle) method is called.

The [`beforeOpen`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#beforeopen) and [`beforeClose`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#beforeclose) events can be canceled to prevent the popup from opening or closing. For more information, see [Events](./events).
