---
layout: post
title: Getting Started with Angular Emoji Picker | Syncfusion
description: Learn how to get started with the Syncfusion Angular Emoji Picker control. Install the package, add the theme, and render the Emoji Picker button.
platform: ej2-angular
control: Getting Started
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Angular Emoji Picker

The Angular Emoji Picker renders a button that opens a searchable, categorized emoji palette. This guide shows how to set up an Angular project with TypeScript, add the Syncfusion<sup style="font-size:70%">&reg;</sup> Angular Emoji Picker, and render its button.

The [Angular CLI](https://github.com/angular/angular-cli) creates, manages, and builds Angular applications. The steps below use the CLI to create a new standalone application.

## Prerequisites

- Install a supported [Node.js](https://nodejs.org/en) LTS release and npm (or another Node package manager) before continuing.
- Ensure your environment meets the [System Requirements for Syncfusion<sup style="font-size:70%">&reg;</sup> Angular UI Components](../system-requirement).
- This walkthrough assumes Angular 17 or later with standalone components. The example below defines the class `AppComponent` in the file `src/app/app.component.ts`. Angular 20 and later create the root component as `src/app/app.ts`, with the class `App`. Rename the file and the class to match the example, or apply the changes to your existing root component.

## Set up the Angular application

Install the Angular CLI globally with the following command:

```bash
npm install -g @angular/cli
```

With the Angular CLI installed, run this command to generate a new application:

```bash
ng new syncfusion-angular-app
```

The command prompts you to choose a stylesheet format and whether to enable server-side rendering. Select the options that fit your project. Then navigate to the application directory:

```bash
cd syncfusion-angular-app
```

## Install the Syncfusion<sup style="font-size:70%">&reg;</sup> Angular Emoji Picker package

To install the Syncfusion<sup style="font-size:70%">&reg;</sup> Angular Emoji Picker package, use the following command:

```bash
npm install @syncfusion/ej2-angular-emoji-picker --save
```

The npm command adds the Emoji Picker package and its dependent EJ2 packages to `package.json`.

## Add the CSS reference

Themes for the Syncfusion<sup style="font-size:70%">&reg;</sup> Angular Emoji Picker can be applied using CSS files provided through [npm theme packages](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme). For available themes, refer to the [Themes](https://ej2.syncfusion.com/angular/documentation/appearance/overview) documentation.

This guide uses the Tailwind 3 theme. Install the theme package using the following command:

```bash
npm install @syncfusion/ej2-tailwind3-theme --save
```

Then add the following CSS reference to the **src/styles.css** file. This is the default global stylesheet registered under `styles` in `angular.json`:

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";
```

> You can also refer to the combined CSS file for all Syncfusion components in your application. For more information, see the documentation on [referring themes through npm packages](https://ej2.syncfusion.com/angular/documentation/appearance/overview#using-precompiled-css-and-scss-file).

## Add the Angular Emoji Picker component

Import `EmojiPickerModule` into the root component, and add the `ejs-emojipicker` element to its template. The component renders the Emoji Picker button.

```typescript
import { Component } from '@angular/core';
import { EmojiPickerModule } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker button. -->
    <ejs-emojipicker></ejs-emojipicker>`
})

export class AppComponent { }
```

The Emoji Picker uses the built-in emoji set when the `items` property is not set. To use your own items, bind `items` to a list of objects with `value`, `name`, `keywords`, and `groupBy` properties.

## Run the application

From the project root, run the following command:

```bash
ng serve
```

When the build succeeds, the CLI reports a local URL. Open that URL in a browser to view the Angular Emoji Picker. Stop the server with `Ctrl+C` in the terminal.

The output appears as follows.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/emoji-picker/getting-started/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/emoji-picker/getting-started/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/emoji-picker/getting-started/index" %}

> Refer to the [Angular Emoji Picker](https://www.syncfusion.com/angular-ui-components) product page for more information. You can also explore the [Angular Emoji Picker samples](https://ej2.syncfusion.com/angular/demos/#/tailwind3/emoji-picker/overview.html) that show how to render the Emoji Picker in Angular.
