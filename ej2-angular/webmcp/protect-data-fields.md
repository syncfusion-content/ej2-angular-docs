---
layout: post
title: Protect data fields in Angular WebMCP | Syncfusion
description: Mask or hide sensitive fields, such as email addresses, before data from Syncfusion Angular components reaches an AI assistant through WebMCP.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Protect data fields in Angular WebMCP

Field protection decides which data fields an AI assistant can see. Before data leaves the component, WebMCP shows, masks or removes each field by the level you give it, so private data such as email addresses stays private.

A **field** is one piece of a record, such as a Data Grid column. A **masked** value keeps its shape but hides the content, such as `p***@example.com`.

## When to use it

* Your data has personal details, such as names, emails or phone numbers.
* Some fields, such as passwords or card numbers, must never leave the page.
* Some fields are for internal use only, such as costs or notes.

## Step 1: Set a level for each field

List each field in `fields` with its level.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/fields-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/fields-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/fields-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

Ask the AI assistant: **"List the orders with their email."** In the browser, the assistant sees each email masked and no freight values.

### Field levels

| Level | Browser AI assistants | Your MCP server |
|---|---|---|
| `public` | See the value. | See the value. |
| `internal` | Do not see the value, and cannot sort, filter or group by it. | See the value. |
| `pii` | See a masked value. | See a masked value, unless `revealPii` is `true`. |
| `secret` | Never see it. | Never see it. |
| `excluded` | Do not know the field exists. | Do not know the field exists. |

`pii` means personal data, such as a name, email or phone number. Your MCP server is the optional second way to connect; see [Where agents connect](./where-agents-connect).

> Fields you do not list are treated as `internal`, or as `excluded` for components that hide undeclared fields, such as the Data Grid, Gantt Chart, File Manager and Accumulation Chart. List every field the AI assistant should see as `public`.

## Step 2: Detect personal data in text

`detectPii` masks emails, phone numbers and card numbers found inside `internal` text, such as a notes column.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    detectPii: true
};
{% endhighlight %}
{% endtabs %}

## Step 3: Allow full record access

Some tools return whole records, such as `getCurrentViewRecords`. Browser AI assistants get them, and see `internal` values, only when you set `allowRawDataRead: true`. Use it only when the data on the page is not sensitive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    allowRawDataRead: true
};
{% endhighlight %}
{% endtabs %}

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `fields` | Object | None | Maps each field name to its level: `public`, `internal`, `pii`, `secret` or `excluded`. |
| `detectPii` | Boolean | `false` | Masks emails, phone numbers and card numbers found inside `internal` text. |
| `allowRawDataRead` | Boolean | `false` | Lets browser AI assistants see `internal` values and use tools that return whole records. |
| `revealPii` | Boolean | `false` | Shows `pii` values to your MCP server only. Browser AI assistants always see them masked. |

> Exported files cannot be masked. That's why export tools, such as `exportGrid`, always ask the user first.

## Best practices

* List every field. Mark personal data `pii`, and passwords or card numbers `secret`.
* Mark fields the AI assistant should never mention `excluded`.
* Turn on `detectPii` for free-text fields.
* Leave `allowRawDataRead` off unless all data on the page can be shared.

## Troubleshooting

**A value shows as `p***@example.com`:** The field is `pii`. This is expected.

**A field is missing:** The field is `internal`, `secret` or `excluded`, or is not listed in `fields`.

**The AI assistant says the field is not allowed:** A browser call named an `internal` or `pii` field. Mark the field `public`, or set `allowRawDataRead: true` for `internal` fields.

## See also

* [Approvals](./approvals)
* [Where agents connect](./where-agents-connect)
