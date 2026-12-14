import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    [promptSuggestions]="promptSuggestions"
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public promptSuggestions: string[] = ["How do I quote part of an answer?"];

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse: string = "Quote reply lets you select part of an answer and quote it in your next prompt. Select the text, then choose Quote in reply or press Alt+Q.";
      this.aiAssistViewComponent.addPromptResponse(defaultResponse, true);
    }, 1000);
  }
}
