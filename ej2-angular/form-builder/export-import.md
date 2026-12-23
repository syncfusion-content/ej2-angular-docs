---
layout: post
title: Exporting and Importing in Angular Form Builder control | Syncfusion
description: Learn how to export and import in the Angular Form Builder control. Export to reuse the form schema and import to edit an existing schema.
platform: ej2-angular
control: Exporting and Importing
documentation: ug
domainurl: ##DomainURL##
---

# Exporting and Importing in Angular Form Builder component

The Angular Form Builder supports exporting the generated form schema for reuse in the Form Renderer control and importing an existing schema back into the builder for further editing.

## Export form schema

You can export the generated form schema by clicking the **Export** button in the toolbar at the top of the Form Builder control. The exported schema includes the form structure, field configuration, and other properties required to recreate the form.

You can use the exported schema in the Form Renderer control to render the same form at runtime.

### Disabling the export

Exporting can be disabled in the Form Builder component by setting the [allowExport](https://ej2.syncfusion.com/angular/documentation/api/form-builder/index-default#allowexport) property to `false`. The default value of the property is `true`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/form-builder/export-import-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/form-builder/export-import-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

The output will appear as follows:

![Disabling the export](./images/form-builder-export.png)

## Import form schema

A form schema can be imported into the Form Builder component using the **Import** button in the top toolbar. This feature allows users to load a complete form schema, reuse previously exported schemas, and modify them as needed.

![Import schema dialog](./images/form-builder-import-schema.png)

The import process validates the schema before applying it to the Form Builder. If the JSON is invalid or the schema is unsupported, the import is rejected, and the existing form remains unchanged.

File upload is disabled by default. Set `enableFileUploadImport` to `true` to enable the upload option.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/form-builder/export-import-cs3/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/form-builder/export-import-cs3/src/main.ts %}
{% endhighlight %}
{% endtabs %}

### Setting form schema programmatically

To import a form, assign the exported schema to the [schema](https://ej2.syncfusion.com/angular/documentation/api/form-builder/index-default#schema) property of the Form Builder. This loads the form definition into the builder so that you can continue editing it.

The following example shows how to import a schema object to the Form Builder.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/form-builder/export-import-cs2/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/form-builder/export-import-cs2/src/main.ts %}
{% endhighlight %}
{% endtabs %}

![Import schema property](./images/form-builder-schema-import.png)