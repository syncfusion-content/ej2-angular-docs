---
layout: post
title: Roles and permissions in Angular WebMCP | Syncfusion
description: Decide which WebMCP tools each user role can use on Syncfusion Angular components, with role permissions, denied permissions and business rules.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Roles and permissions in Angular WebMCP

Roles and permissions decide which tools an AI assistant may use for the signed-in user. Nothing is allowed by default, so the assistant can do only what you grant.

A **permission** is the right to use a group of tools. For example, `grid.view.update` allows sorting, filtering and paging the Data Grid. A **role** is a name such as `Reader` or `Editor`, and you give each role a list of permissions. A tool runs only when one of the user's roles has its permission.

## When to use it

* Different users need different rights, such as readers and editors.
* Some actions, such as deleting records, must never be done by an AI assistant.
* Your server already decides what each user may do.

## Step 1: Give permissions to roles

Return the user's roles from `context`, and list each role's permissions in `rolePermissions`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/roles-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/roles-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/roles-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

In this sample the user is an `Editor`, so the AI assistant can read, sort, filter, edit and add rows. A `Reader` could only read and change the view.

A user can have several roles, and their permissions are combined. Roles do not inherit from each other, so list every permission each role needs.

### Permission names

Each permission is named `<component>.<area>.<action>`. The Data Grid permissions are:

| Permission | What it allows |
|---|---|
| `grid.columns.read` | Read the column settings. |
| `grid.rows.read` | Read the selected rows and pending edits. |
| `grid.data.read` | Read the records the Grid shows. |
| `grid.view.update` | Sort, filter, group, page, search, and show or hide columns. |
| `grid.selection.update` | Select rows and cells. |
| `grid.rows.update` | Update records and cells. |
| `grid.rows.create` | Add records. |
| `grid.rows.delete` | Delete records. |
| `grid.rows.export` | Export, copy and print. |

Every component page lists its own permissions. See [Supported components](./all-controls).

## Step 2: Block a permission for everyone

`deniedPermissions` removes permissions, whichever role grants them. Use it to switch off a risky action for the whole component.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    deniedPermissions: ['grid.rows.delete']
};
{% endhighlight %}
{% endtabs %}

## Step 3: Load permissions from your server

When your server decides what each user may do, pass a `permissions` function. It receives the signed-in user and returns, or resolves to, a list of permission names. They're added to the ones from `rolePermissions`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    permissions: (context) => {
        return fetch('/api/permissions?user=' + context.userId).then((r) => r.json());
    }
};
{% endhighlight %}
{% endtabs %}

> The `context`, `permissions` and `authorize` functions must answer within 2 seconds, or the call is refused.

## Step 4: Add a business rule

`authorize` runs after the permission check, and can only refuse. Return `true` to allow, `false` to refuse, or a message that tells the AI assistant why.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
public webMcpOptions: RegisterOptions = {
    // ...other options
    authorize: (tool, args, context) => {
        if (tool.name === 'deleteRecord' && new Date().getHours() >= 18) {
            return 'Rows can only be deleted during office hours.';
        }
        return true;
    }
};
{% endhighlight %}
{% endtabs %}

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `rolePermissions` | Object | None | Maps each role name to its list of permissions. |
| `permissions` | Function | None | Receives the signed-in user and returns, or resolves to, more permissions for that user. |
| `deniedPermissions` | String array | None | Permissions that no role can use on this component. |
| `extraPermissions` | Object | None | Adds permissions a tool needs on top of its own, such as `{ deleteRecord: ['orders.admin'] }`. |
| `authorize` | Function | None | A last check before a tool runs. Returns `true`, `false` or a message. |
| `onToolCall` | Function | None | Receives the tool name, transport and user id (never the tool's arguments). Return `true` or `undefined` to continue; any other value cancels the call. |
| `publicTools` | String array | None | Read-only tools that may run without a signed-in user. They cannot return whole records. |
| `allowPublicMutations` | Boolean | `false` | Allows a data-changing tool to be listed in `publicTools`. It still needs a signed-in user and permission. |
| `callbackTimeoutMs` | Number | `2000` | Lowers the time allowed for `context`, `permissions` and `authorize`. |

## Best practices

* Start each role with read permissions only, and add more as needed.
* Use `deniedPermissions` for actions no AI assistant should take on a page.
* Keep `context` fast. Read the user from memory, not from the network.
* Tool arguments never decide who the user is. Identity always comes from `context`.

## Troubleshooting

**The AI assistant says permission denied:** Add the tool's permission to the user's role in `rolePermissions`, and check the roles that `context` returns.

**A tool is refused with your own message:** Your `authorize` function refused it.

## See also

* [Signed-in user](./signed-in-user)
* [Approvals](./approvals)
* [Turn tools on or off](./turn-tools-on-or-off)
