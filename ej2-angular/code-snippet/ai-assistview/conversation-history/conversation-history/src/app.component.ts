import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    [showConversationHistory]="true"
    conversationStorage="Memory"
    promptPlaceholder="Type a message..."
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse: string = "Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.";
      this.aiAssistViewComponent.addPromptResponse(defaultResponse);
    }, 1000);
  }
}
