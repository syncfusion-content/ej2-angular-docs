---
layout: post
title: Getting Started with Angular AI AssistView | Syncfusion®
description: Learn how to set up Angular AI AssistView, install dependencies, and build your first AI-powered conversation interface.
platform: ej2-angular
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Angular AI AssistView

This section explains how to create a simple **AI AssistView** component and configure its available functionalities in Angular.

## Prerequisites

| Requirement | Version |
|-------------|---------|
| Angular | 12 and above |
| Node.js | 14.0.0 or above, Recommended: Latest Version |

> Note: This guide supports recent Angular versions including Angular 21 and standalone components. For detailed compatibility, refer to the Angular version support matrix in the Syncfusion docs.

### Angular supported versions

| Angular Version | Minimum Syncfusion<sup style="font-size:70%">&reg;</sup> Angular AI AssistView / Interactive Chat Version |
|-----------------|----------------------------------------------------------------------------------|
| [Angular v20](https://www.syncfusion.com/blogs/post/whats-new-in-angular-20) | 29.2.8 |
| [Angular v19](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84/) | 26.1.35 |
| [Angular v18](https://blog.angular.dev/angular-v18-is-now-available-e79d5ac0affe/) | 25.2.3 |
| [Angular v17](https://blog.angular.io/introducing-angular-v17-4d7033312e4b/) | 23.2.4 |
| [Angular v16](https://blog.angular.io/angular-v16-is-here-4d7a28ec680d/) | 21.1.39 |
| [Angular v15](https://blog.angular.io/angular-v15-is-now-available-df7be7f2f4c8/) | 20.4.38 |
| [Angular v14](https://blog.angular.io/angular-v14-is-now-available-391a6db736af/) | 20.2.36 |
| [Angular v13](https://blog.angular.io/angular-v13-is-now-available-cce66f7bc296/) | 19.4.38 and above |
| [Angular v12](https://blog.angular.io/angular-v12-is-now-available-32ed51fbfd49/) | 19.3.43 |

### Browser Support

| Browser | Supported Versions |
|:--------|:-------------------|
| Google Chrome, including Android & iOS | Latest 2 versions |
| Mozilla Firefox | Latest version |
| Microsoft Edge | Latest 2 versions |
| Apple Safari, including iOS | Latest 2 versions |

## Setup the Angular application

A straightforward approach to beginning with Angular is to create a new application using the [Angular CLI](https://github.com/angular/angular-cli). Install Angular CLI globally with the following command:

```bash
npm install -g @angular/cli
```

> **Angular 21 Standalone Architecture:** Standalone components are the default in Angular 21. This guide uses the modern standalone architecture. If you need more information about the standalone architecture, refer to the [Standalone Guide](https://ej2.syncfusion.com/angular/documentation/getting-started/angular-standalone).

## Create a new application

With Angular CLI installed, execute this command to generate a new application:

```bash
ng new syncfusion-angular-app
```

* This command will prompt you to configure settings like enabling Angular routing and choosing a stylesheet format.

```bash
? Which stylesheet format would you like to use? (Use arrow keys)
> CSS             [ https://developer.mozilla.org/docs/Web/CSS                     ]
  Sass (SCSS)     [ https://sass-lang.com/documentation/syntax#scss                ]
  Sass (Indented) [ https://sass-lang.com/documentation/syntax#the-indented-syntax ]
  Less            [ http://lesscss.org                                             ]
```

* By default, a CSS-based application is created. Use SCSS if required:

```bash
ng new syncfusion-angular-app --style=scss
```

* During project setup, when prompted for the Server-side rendering (SSR) option, choose the appropriate configuration.

![Server_Side_Rendering_Setup](images/getting-started/SSR.png)

* Select the required AI tool or 'none' if you do not need any AI tool.

![AI_Tool_Setup](images/getting-started/AI-Tool.png)

* Navigate to your newly created application directory:

```bash
cd syncfusion-angular-app
```

> Note: In Angular 19 and below, it uses `app.ts`, `app.component.html`, `app.component.css` etc. In Angular 20+, the CLI generates a simpler structure with `src/app/app.ts`, `app.html`, and `app.css` (no `.component.` suffixes).

## Adding Syncfusion<sup style="font-size:70%">&reg;</sup> Angular AI AssistView package

To install the AI AssistView package, use the following command:

```bash
npm install @syncfusion/ej2-angular-interactive-chat
```

## Adding CSS reference

Themes for Syncfusion® AI AssistView components can be applied using CSS files provided through [npm theme packages](https://www.npmjs.com/package/@syncfusion/ej2-material3-theme). For available themes, refer to the [Themes](https://ej2.syncfusion.com/angular/documentation/appearance/overview) documentation.

Install the Material 3 theme package using the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-material3-theme --save

{% endhighlight %}
{% endtabs %}

Then add the following CSS reference to the `src/styles.css` file:

{% tabs %}
{% highlight css tabtitle="styles.css" %}

@import "../node_modules/@syncfusion/ej2-material3-theme/styles/ai-assistview/index.css";

{% endhighlight %}
{% endtabs %}

## Adding AI AssistView component

Modify the template in the **src/app/app.ts** file to render the AI AssistView component. Add the Angular AI AssistView by using `<ejs-aiassistview>` selector in `template` section of the **app.ts** file.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
{% include code-snippet/ai-assistview/getting-started/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/getting-started/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/getting-started" %}

## Run the application

After completing the configuration required to render a basic AI AssistView, run the following command to display the output in your default browser.

```
ng serve
```
> **Note:** Starting from version 33.1x, when a user submits a prompt to the AI AssistView, the component automatically scrolls and focuses on the latest prompt and response. This behavior eliminates the need for users to manually scroll down to see the new response, ensuring they always view the most recent AI response without interruption. Prior to version 33.1x, the previous responses remained visible when new responses were added.

## Registering Your Syncfusion License

Before using Syncfusion components, generate a license key from the [Syncfusion License Dashboard](https://www.syncfusion.com/account/downloads) and register

Open the `main.ts` file and add the following code:

```typescript
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense('YOUR_LICENSE_KEY');
```

> **Note:** A valid Syncfusion license is required for production use. If a valid license is not registered, a trial license warning message will be displayed when the application runs.

## Configure suggestions and responses

Use the [promptSuggestions](../api/ai-assistview#promptsuggestions) property to display a list of predefined suggestion chips. To provide custom responses, handle the [promptRequest](../api/ai-assistview#promptrequest) event, which is triggered when a user query is sent.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
{% include code-snippet/ai-assistview/defaultprompts/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/ai-assistview/defaultprompts/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/samples/ai-assistview/defaultprompts" %}

### Production Build

To create an optimized production build, run:

```bash
ng build
```

This command compiles the application and generates the production-ready files in the `dist/` directory.

To preview the production build locally, run:

```bash
npx http-server dist
```

Then open the URL displayed in the terminal.

## Configure AI Providers

The AI AssistView sends each prompt to an AI provider. Every provider ships in the `@syncfusion/ej2-interactive-chat` package, which is installed with `@syncfusion/ej2-angular-interactive-chat`, so no extra package is needed. Create a provider instance and assign it to the [provider](../api/ai-assistview#provider) property of the AI AssistView component.

Each server-side provider needs a server endpoint that holds the API key. The provider classes need no vendor SDK; the Amazon Bedrock route is the exception and imports the AWS SDK. Chrome AI runs on the device and needs no endpoint. Check `ChromeAIProvider.isSupported()` before you use it, because only supported browsers offer the built-in model.

### Add a server endpoint

The `url` of a provider is a route on your server. The provider posts the request body of the AI service to `url` plus the service path, for example `/messages` for Anthropic and `/chat/completions` for OpenAI-compatible services. The endpoint adds the API key, sends the body to the service and streams the answer back, so the key never reaches the browser. The following endpoints are Next.js route handlers. The `params` Promise in the dynamic routes needs Next.js 15 or later. Except for Amazon Bedrock, the route forwards the upstream stream unchanged. The Bedrock route converts the AWS event stream into server-sent events, which is the format the provider reads.

Choose the provider:

{% tabs %}
{% highlight ts tabtitle="OpenAI" %}
// /app/ai/openai/responses/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="OpenAI-compatible" %}
// /app/ai/groq/chat/completions/route.ts
// Groq is shown. For Azure OpenAI, Fireworks, Mistral, DeepSeek, xAI or OpenRouter,
// change the service URL and the key.
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
// /app/ai/anthropic/messages/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
// /app/ai/gemini/[model]/route.ts
// The provider posts to /ai/gemini/<model>:streamGenerateContent
export const maxDuration = 30;

export async function POST(
  req: Request,
  { params }: { params: Promise<{ model: string }> },
) {
  const { model } = await params;
  if (!/^[\w.-]+:streamGenerateContent$/.test(model)) {
    return new Response("Unknown route", { status: 404 });
  }
  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}?alt=sse`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY!,
      },
      body: await req.text(),
      signal: req.signal,
    },
  );
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
// /app/ai/cohere/chat/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.cohere.com/v2/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.COHERE_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
// npm install @aws-sdk/client-bedrock-runtime
// /app/ai/bedrock/[modelId]/converse-stream/route.ts
import {
  BedrockRuntimeClient,
  ConverseStreamCommand,
} from "@aws-sdk/client-bedrock-runtime";

export const maxDuration = 30;

const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ modelId: string }> },
) {
  const { modelId } = await params;
  const body = await req.json();
  const response = await client.send(
    new ConverseStreamCommand({ ...body, modelId: decodeURIComponent(modelId) }),
    { abortSignal: req.signal },
  );

  // The provider reads server-sent events: one event per Bedrock stream event.
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const event of response.stream!) {
        const [name, payload] = Object.entries(event)[0];
        controller.enqueue(encoder.encode(`event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream" } });
}
{% endhighlight %}
{% endtabs %}

> **Note:** The request body and the tools come from the browser, so treat them as untrusted input. Authenticate the endpoint, and limit the size and rate of requests, before you deploy.

Pass the provider class and the `url` that match each route:

| Provider class | Route file | `url` to pass |
|---|---|---|
| `OpenAIProvider` | `app/ai/openai/responses/route.ts` | `/ai/openai/responses`, called directly |
| `OpenAICompatibleProvider` | `app/ai/groq/chat/completions/route.ts` | `/ai/groq`, with `/chat/completions` appended |
| `AnthropicProvider` | `app/ai/anthropic/messages/route.ts` | `/ai/anthropic`, with `/messages` appended |
| `GeminiProvider` | `app/ai/gemini/[model]/route.ts` | `/ai/gemini`, with `/<model>:streamGenerateContent` appended |
| `CohereProvider` | `app/ai/cohere/chat/route.ts` | `/ai/cohere`, with `/chat` appended |
| `BedrockProvider` | `app/ai/bedrock/[modelId]/converse-stream/route.ts` | `/ai/bedrock`, with `/<model>/converse-stream` appended |

### Define environment variables

Add the credentials of your provider to **.env.local** in the project root. The server endpoints above read these names. Replace the placeholder values with your own keys, and do not commit the file to source control.

{% tabs %}
{% highlight bash tabtitle="OpenAI" %}
OPENAI_API_KEY="your-openai-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Groq" %}
GROQ_API_KEY="your-groq-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Anthropic" %}
ANTHROPIC_API_KEY="your-anthropic-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Gemini" %}
GEMINI_API_KEY="your-gemini-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Cohere" %}
COHERE_API_KEY="your-cohere-api-key"
{% endhighlight %}
{% highlight bash tabtitle="AWS" %}
AWS_ACCESS_KEY_ID="your-aws-access-key-id"
AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
AWS_REGION="us-east-1"
{% endhighlight %}
{% highlight bash tabtitle="Chrome AI" %}
# No environment variables. Chrome AI runs in the browser and needs no API key.
{% endhighlight %}
{% endtabs %}

### Angular component examples

Create the provider with the `url` of its server endpoint, and bind it to the `provider` property of the AI AssistView component. Each example below is the complete **src/app/app.component.ts** file for that provider.

{% tabs %}
{% highlight ts tabtitle="OpenAI" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  public provider: any = new OpenAIProvider({
    url: '/ai/openai/responses',
    defaultModel: 'gpt-5-mini'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Groq" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { OpenAICompatibleProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  // Groq uses the OpenAI-compatible Chat Completions API. The provider appends /chat/completions to the url.
  public provider: any = new OpenAICompatibleProvider({
    url: '/ai/groq',
    defaultModel: 'llama-3.3-70b-versatile'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { AnthropicProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  public provider: any = new AnthropicProvider({
    url: '/ai/anthropic',
    defaultModel: 'claude-sonnet-4-5'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { GeminiProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  public provider: any = new GeminiProvider({
    url: '/ai/gemini',
    defaultModel: 'gemini-2.5-flash'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { CohereProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  public provider: any = new CohereProvider({
    url: '/ai/cohere',
    defaultModel: 'command-a-03-2025'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { BedrockProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `<ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>`
})
export class AppComponent {
  public provider: any = new BedrockProvider({
    url: '/ai/bedrock',
    defaultModel: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0'
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Chrome AI" %}
import { Component } from '@angular/core';
import { AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';
import { ChromeAIProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: 'app-root',
  template: `
    @if (supported) {
      <ejs-aiassistview id="aiAssistView" [provider]="provider" height="450px"></ejs-aiassistview>
    } @else {
      <p>Chrome built-in AI is not available in this browser.</p>
    }`
})
export class AppComponent {
  // Chrome AI needs no server endpoint and no API key. Check support before you render the component.
  public supported: boolean = ChromeAIProvider.isSupported();
  public provider: any = new ChromeAIProvider();
}
{% endhighlight %}
{% endtabs %}

## Troubleshooting

- **AI AssistView styles are not applied:** Ensure the required Syncfusion theme CSS is imported in `src/styles.css`.
- **Trial license warning message:** Register a valid Syncfusion license key using the `registerLicense()` method from `@syncfusion/ej2-base`.
- **Port 4200 is already in use:** Stop the conflicting process or run the application on a different port:

  ```bash
  ng serve --port 3000
  ```
