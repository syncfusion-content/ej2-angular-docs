---
layout: post
title: Getting started in Angular WebMCP | Syncfusion
description: Add WebMCP to a Syncfusion Angular Data Grid step by step and let an AI assistant in Chrome sort and filter it.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Getting started in Angular WebMCP

This section explains how to add WebMCP to a Syncfusion® Angular Data Grid, so that an AI assistant in Chrome can read, sort and filter it.

## Prerequisites

Ensure the following are available on your machine:

* A Chromium-based browser, such as Chrome or Edge. Firefox and Safari do not support WebMCP yet.
* Node.js 18 or later.
* Angular 19 or later.
* A code editor, such as Visual Studio Code.
* A Google AI Studio API key, for the browser extension that acts as the AI assistant.

## Dependencies

The following packages are needed to use WebMCP with the Data Grid.

```text
|-- @syncfusion/ej2-angular-webmcp
|-- @syncfusion/ej2-angular-grids
|-- @syncfusion/ej2-material3-theme
```

## WebMCP setup

Before you try WebMCP locally, turn it on in Chrome and add an AI assistant.

1. Open `chrome://flags/`, turn on **WebMCP for testing**, and click **Relaunch**.
2. Add the [WebMCP - Model Context Tool Inspector](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd) extension from the Chrome Web Store.
3. Create an API key in [Google AI Studio](https://aistudio.google.com/app/apikey), open the extension, and paste the key.

The extension is now ready to use the tools of WebMCP-enabled Syncfusion® components.

## Integrating WebMCP

Follow these steps to add WebMCP to a Data Grid.

### Step 1: Create an application

Create an Angular 19 or later application with the [Angular CLI](https://angular.dev/tools/cli). Install the CLI, create the project, and change into the project directory.

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm install -g @angular/cli
ng new syncfusion-angular-app --defaults --style=css --routing=false
cd syncfusion-angular-app
{% endhighlight %}
{% endtabs %}

### Step 2: Install the packages

Install the Angular WebMCP package and the Data Grid package. The WebMCP packages `@syncfusion/ej2-webmcp` and `@syncfusion/ej2-webmcp-core` are installed with them.

{% tabs %}
{% highlight bash tabtitle="npm" %}
npm install @syncfusion/ej2-angular-grids @syncfusion/ej2-angular-webmcp --save
{% endhighlight %}
{% endtabs %}

Then install the **Material 3** theme and add the theme styles to **src/styles.css**. For other themes, see [Themes](https://ej2.syncfusion.com/angular/documentation/appearance/theme).

{% tabs %}
{% highlight bash tabtitle="npm" %}
npm install @syncfusion/ej2-material3-theme --save
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight css tabtitle="styles.css" %}
@import '../node_modules/@syncfusion/ej2-material3-theme/styles/material3.css';
{% endhighlight %}
{% endtabs %}

### Step 3: Register the Data Grid

Add a Data Grid to the application component in **src/app/app.component.ts**. Then make its tools available in two calls:

1. `WebMcp.Inject(GridWebMcp)` loads the Data Grid tools. Call it once for each component type.
2. The `ejsWebMcp` directive connects this Grid to WebMCP. Import `EjsWebMcpDirective`, set `[ejsWebMcp]` to the Grid's template reference and `[webMcpOptions]` to the registration options. The Grid stays registered until the component is destroyed. With NgModules, import `WebMcpModule` instead of `EjsWebMcpDirective`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/getting-started-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/getting-started-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/getting-started-cs1" %}

The options in this sample mean:

| Option | Value in the sample | What it does |
|---|---|---|
| `name` | `'orders'` | The name the AI assistant sees. Tools appear as `orders_sortByColumn`, `orders_filterByColumn` and so on. |
| `context` | A function that returns `{ userId: 'u-101', roles: ['Reader'] }` | Tells WebMCP who the signed-in user is. In your app, return the real user. |
| `rolePermissions` | `Reader: ['grid.data.read', 'grid.view.update']` | Lets the `Reader` role read rows, and sort, filter and page. It cannot change data. |
| `fields` | Every column set to `'public'` | Lists the columns the AI assistant may see. |

> Each tool needs its Grid feature. This sample turns on `allowSorting`, `allowFiltering` and `allowPaging` and provides their services (`SortService`, `FilterService` and `PageService`). If a feature is off, its tool fails with a message that names the missing module.

### Step 4: Run the application

Run `ng serve` and open the page in Chrome at the address it prints, by default `http://localhost:4200`.

### Step 5: Test with the AI assistant

1. Open the Model Context Tool Inspector. It lists the Grid's tools, such as `orders_sortByColumn`.
2. Ask: **"Sort the orders by freight, highest first."** The Grid sorts the Freight column in descending order.
3. Ask: **"Show only orders shipped to London."** The Grid filters the Ship City column.
4. Ask: **"Change the freight of order 10248 to 40."** The assistant cannot, because the `Reader` role has no permission to change data.

To let users change data, see [Roles and permissions](./roles-and-permissions) and [Approvals](./approvals).

## Prepare for production

Before you publish the page, make sure that:

* WebMCP is turned on for your site through the **origin trial**. The `chrome://flags` setting is for testing only.
* The page is served over **HTTPS**.
* The page is served with the **`Origin-Agent-Cluster: ?1`** response header.

> **What is the `Origin-Agent-Cluster` header?** It is a response header that your web server sends with the page. The value `?1` asks the browser to keep your page separate from pages of other subdomains of the same site, such as `shop.example.com` and `blog.example.com`. WebMCP requires this separation, so that another page cannot use your page's tools. You set it once in your web server or hosting configuration; no code change in the page is needed. See [Set the Origin-Agent-Cluster header](#set-the-origin-agent-cluster-header).

If any of these is missing, `onTransportUnavailable` reports the reason. See [Page settings and logging](./page-settings-and-logging).

Then check the following list before release:

* Each role has only the permissions it needs.
* `onApprove` shows the user what will change.
* Every data field is listed in `fields`.
* Each component has a clear `name` that is unique on the page.
* `onTransportUnavailable` and `onAudit` send events to your log.
* A visible switch calls `WebMcp.disable()`, so users can disable the AI assistant.

### Set the Origin-Agent-Cluster header

Add the header in the server that serves your page. The following examples show common servers.

{% tabs %}
{% highlight js tabtitle="Node.js (Express)" %}
app.use(function (req, res, next) {
    res.setHeader('Origin-Agent-Cluster', '?1');
    next();
});
{% endhighlight %}
{% highlight xml tabtitle="IIS (web.config)" %}
<system.webServer>
    <httpProtocol>
        <customHeaders>
            <add name="Origin-Agent-Cluster" value="?1" />
        </customHeaders>
    </httpProtocol>
</system.webServer>
{% endhighlight %}
{% highlight bash tabtitle="nginx" %}
add_header Origin-Agent-Cluster "?1" always;
{% endhighlight %}
{% highlight bash tabtitle="Apache" %}
Header always set Origin-Agent-Cluster "?1"
{% endhighlight %}
{% endtabs %}

To check it, open the page in Chrome, press **F12**, select the page request on the **Network** tab, and look for `Origin-Agent-Cluster: ?1` under **Response Headers**.

## Best practices

* Expose only the tools your app needs. See [Turn tools on or off](./turn-tools-on-or-off).
* Give each role the fewest permissions it needs.
* Ask the user before any change. See [Approvals](./approvals).
* Hide or mask private columns, such as email addresses. See [Protect data fields](./protect-data-fields).
* Use a different `name` for each component on the same page.

## Troubleshooting

**The inspector lists no tools:** Check that **WebMCP for testing** is turned on in `chrome://flags/`, and that the page runs on `localhost` or HTTPS.

**Other tools appear, but no Grid tools:** Call `WebMcp.Inject(GridWebMcp)` before the component renders.

**The assistant says permission denied:** Add the tool's permission to the user's role in `rolePermissions`.

More in [Troubleshooting](./troubleshooting).

## See also

* [Data Grid tools](./controls/data-grid)
* [Roles and permissions](./roles-and-permissions)
* [Approvals](./approvals)
* [Prompt examples](./prompt-examples)
