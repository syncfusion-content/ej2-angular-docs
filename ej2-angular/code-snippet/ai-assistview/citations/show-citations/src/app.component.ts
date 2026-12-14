import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    [showCitations]="true"
    [promptSuggestions]="promptSuggestions"
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public promptSuggestions: string[] = ['How do promises work in JavaScript?'];

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse = 'A promise is a value that may not be ready yet. It starts pending, then becomes fulfilled or rejected [1]. then runs on success and catch runs on failure [2].';
      this.aiAssistViewComponent.addPromptResponse(defaultResponse, true, {
        sources: [
          {
            title: 'Using promises',
            url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
            domain: 'developer.mozilla.org',
            snippet: 'A promise is pending until it is fulfilled or rejected.'
          },
          {
            title: 'Promise.prototype.then()',
            url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then',
            domain: 'developer.mozilla.org',
            snippet: 'then and catch handle fulfillment and rejection.'
          }
        ]
      });
    }, 1000);
  }
}
