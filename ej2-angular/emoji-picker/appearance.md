---
layout: post
title: Appearance in Angular Emoji Picker | Syncfusion
description: Learn how to change the icon, add custom CSS classes, disable, and style the Syncfusion Angular Emoji Picker with themes and CSS.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Appearance in Angular Emoji Picker

You can customize the appearance of the Emoji Picker with the following properties and CSS classes.

## Custom icon

The Emoji Picker button shows only an icon. The [`iconCss`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#iconcss) property sets the CSS classes of the icon. The default value is `e-icons e-emoji`. The accessible name of the button is the localized **Emoji Picker** text.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/custom-icon/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/custom-icon/src/main.ts %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/custom-icon/src/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/custom-icon/index" %}

## CSS class

The [`cssClass`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#cssclass) property adds one or more CSS classes, separated by a space, to both the Emoji Picker button and the popup. Use it to style one Emoji Picker without changing the others.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/css-class/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/css-class/src/main.ts %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/css-class/src/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/css-class/index" %}

## Disabled state

To disable the Emoji Picker, bind the [`disabled`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#disabled) property to `true`. A disabled Emoji Picker cannot be opened, and an open popup is closed when the property changes to `true`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/disabled/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/disabled/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/disabled/index" %}

## Themes

The Emoji Picker supports the Syncfusion built-in themes, such as Tailwind 3, Bootstrap 5.3, Fluent 2, Material 3, and High Contrast, in light and dark modes. You can also customize a theme with the [Theme Studio](https://ej2.syncfusion.com/themestudio/).

## CSS classes for customization

The following CSS classes can be used to customize the Emoji Picker.

| CSS class | Element |
|---|---|
| `e-emoji-picker` | The Emoji Picker button. |
| `e-emoji-picker-popup` | The popup. |
| `e-emoji-picker-header` | The header that contains the search box. |
| `e-emoji-picker-search` | The search box. |
| `e-emoji-picker-toolbar` | The category toolbar. |
| `e-emoji-picker-category` | A category button in the toolbar. |
| `e-emoji-picker-content` | The scrollable area of the palette. |
| `e-emoji-picker-grid` | The grid of items. |
| `e-emoji-picker-item` | An item in the grid. |
| `e-emoji-picker-selected` | The last selected item. |
| `e-emoji-picker-no-result` | The message shown when the search finds no items. |
| `e-emoji-picker-footer` | The footer that shows the focused item and the **Esc to close** hint. |
