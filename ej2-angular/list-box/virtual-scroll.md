---
layout: post
title: Virtualization in Angular ListBox | Syncfusion®
description: Render large Syncfusion Angular ListBox datasets efficiently with enableVirtualization, loading items while scrolling.
platform: ej2-angular
control: Virtualization
documentation: ug
domainurl: ##DomainURL##
---

# Virtualization in Angular ListBox

Virtualization improves the performance of the Angular ListBox when working with large datasets. Instead of rendering all items at once, the ListBox renders only the items that are visible within the specified height and dynamically loads additional items as scrolling occurs. This approach reduces the number of DOM elements and helps maintain smooth scrolling and better responsiveness.

During initial rendering, the ListBox loads only the items required to fill the visible area. As the user scrolls, additional items are loaded on demand, while the existing list elements are reused to display new content. By recycling DOM elements internally, virtualization minimizes memory usage and improves rendering efficiency, even when the data source contains thousands of records.

Virtualization requires three settings:

1. Module injection: `ListBoxComponent.Inject(VirtualScroll)` in the component file.
2. The [`enableVirtualization`](https://ej2.syncfusion.com/angular/documentation/api/list-box#enablevirtualization) property, set to `true`.
3. The [`height`](https://ej2.syncfusion.com/angular/documentation/api/list-box#height) property. The height determines how many items are visible, and therefore how many items the ListBox renders at one time.

The following example demonstrates the Angular ListBox with virtualization enabled.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/listbox/virtual-scroll/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/listbox/virtual-scroll/src/main.ts %}
{% endhighlight %}
{% highlight html tabtitle="virtual-scroll.html" %}
{% include code-snippet/listbox/virtual-scroll/src/virtual-scroll.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/listbox/virtual-scroll" %}
