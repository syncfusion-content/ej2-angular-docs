import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    [agentModeSettings]="agentModeSettings"
    promptPlaceholder="Type a message..."
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public agentModeSettings: any = {
    enable: true,
    selectedMode: 'Ask',
    customAgents: [
      { id: 'writer', name: 'Writer', description: 'Drafts and edits text.', instructions: 'Answer as a careful technical writer.' }
    ]
  };

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse = 'Agent modes choose how the assistant handles a prompt. Ask answers questions, Plan researches an approach before changes, and Agent carries out tasks.';
      this.aiAssistViewComponent.addPromptResponse(defaultResponse);
    }, 1000);
  }
}
