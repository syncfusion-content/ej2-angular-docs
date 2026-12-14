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
      const defaultResponse: string = "Split view opens up to six conversations side by side. Drag a conversation from the history panel onto the chat area to open it in a new pane.";
      this.aiAssistViewComponent.addPromptResponse(defaultResponse);
    }, 1000);
  }
}
