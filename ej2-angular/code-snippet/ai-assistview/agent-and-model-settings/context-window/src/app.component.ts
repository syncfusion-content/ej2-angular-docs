import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    promptPlaceholder="Type a message..."
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse = 'The prompt input shows how much of the model\'s context window the conversation uses. Send a few more prompts and the indicator grows as the conversation gets longer.';
      this.aiAssistViewComponent.addPromptResponse(defaultResponse);
    }, 1000);
  }
}
