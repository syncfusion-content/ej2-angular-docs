---
layout: post
title: Query Builder in Angular WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Angular Query Builder through WebMCP, with setup, permissions, and every tool with whether it requires approval.
control: WebMCP
platform: ej2-angular
documentation: ug
domainurl: ##DomainURL##
---

# Query Builder in Angular WebMCP

WebMCP enables an AI assistant in the browser work with the Syncfusion® Angular Query Builder through natural-language prompts. The assistant uses the Query Builder's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to read fields and rules, get the query as SQL, validate rules, or set rules directly or from SQL or MongoDB queries.

## Step 1: Register the Query Builder

Add the Query Builder to the page. Then load its tools with `QueryBuilderWebMcp` and connect it with the `ejsWebMcp` directive.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/webmcp/query-builder-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/webmcp/query-builder-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/webmcp/query-builder-cs1" %}

> The preview shows the Query Builder. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Query Builder provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### Data reading tools

These tools return data or settings. They never change anything.

| Tool | What it does | Enabled by default |
|---|---|---|
| `getFields` | Lists the QueryBuilder fields that conditions can use, with their labels, data types and operators. | Yes |
| `listItems` | Lists every QueryBuilder group and rule with its path (0-based indexes from the root group), so other tools can target it. | Yes |
| `getRules` | Returns the QueryBuilder rule tree: groups with their condition, and rules with field, operator and value. | Yes |
| `getSql` | Converts the valid QueryBuilder rules to a SQL WHERE-clause string. | Yes |
| `getParameterizedSql` | Converts the valid QueryBuilder rules to a parameterized SQL query with positional (?) or named parameters. | Yes |
| `getMongoQuery` | Converts the valid QueryBuilder rules to a MongoDB query string. | Yes |
| `getFilteredRecords` | Returns the records of the QueryBuilder data source that match the current rules, and their count. Returns full records; see [Protect data fields](../protect-data-fields). | Yes |

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `validateRules` | Validates the QueryBuilder rules, shows the validation messages in the UI and reports whether every rule is valid. | Yes |

### Data editing tools

These tools change the Query Builder's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `setRules` | Replaces all QueryBuilder rules. | Yes | Yes |
| `setRulesFromSql` | Replaces all QueryBuilder rules with the rules parsed from a SQL WHERE clause. | Yes | Yes |
| `setRulesFromMongo` | Replaces all QueryBuilder rules with the rules of a MongoDB query (JSON text). | Yes | Yes |
| `clearRules` | Removes every QueryBuilder rule and group. | Yes | Yes |
| `addRule` | Adds a rule (field, operator, value) at the end of the QueryBuilder group at groupPath ([] is the root group). | Yes | No |
| `addGroup` | Adds a group with its condition and rules at the end of the QueryBuilder group at groupPath. | Yes | No |
| `removeRule` | Removes the QueryBuilder rule at rulePath. | Yes | Yes |
| `removeGroup` | Removes the QueryBuilder group at groupPath and its rules. | Yes | Yes |
| `cloneRule` | Copies the QueryBuilder rule at rulePath to the position right after it. | Yes | No |
| `cloneGroup` | Copies the QueryBuilder group at groupPath, with its rules, to the position right after it. | Yes | No |
| `setRuleLock` | Locks or unlocks the QueryBuilder rule at rulePath, so users can or cannot change it. | Yes | Yes |
| `setGroupLock` | Locks or unlocks the QueryBuilder group at groupPath and its rules. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Query Builder permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `querybuilder.data.read` | Read the data. | `getFilteredRecords` |
| `querybuilder.fields.read` | Read the fields. | `getFields` |
| `querybuilder.query.read` | Read the query. | `getSql`, `getParameterizedSql`, `getMongoQuery` |
| `querybuilder.rules.delete` | Delete rules. | `clearRules`, `removeRule`, `removeGroup` |
| `querybuilder.rules.lock` | Lock rules. | `setRuleLock`, `setGroupLock` |
| `querybuilder.rules.read` | Read the rules. | `listItems`, `getRules` |
| `querybuilder.rules.update` | Change the rules. | `setRules`, `setRulesFromSql`, `setRulesFromMongo`, `addRule`, `addGroup`, `cloneRule`, `cloneGroup` |
| `querybuilder.view.update` | Change the view. | `validateRules` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `getFields`: Lists the QueryBuilder fields that conditions can use, with their labels, data types and operators.
* `validateRules`: Validates the QueryBuilder rules, shows the validation messages in the UI and reports whether every rule is valid.
* `setRules`: Replaces all QueryBuilder rules.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Query Builder tools appear:** Call `WebMcp.Inject(QueryBuilderWebMcp)` before the component renders.

**A tool says a module is not injected or a feature is off:** Turn on that Query Builder feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Spreadsheet](./spreadsheet)
* [File Manager](./file-manager)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
