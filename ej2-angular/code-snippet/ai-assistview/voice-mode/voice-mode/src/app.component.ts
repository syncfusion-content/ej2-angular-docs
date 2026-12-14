import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule, AssistEventArgs } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    promptPlaceholder="Type a message..."
    [voiceSettings]="voiceSettings"
    (voiceModeChange)="onVoiceModeChange($event)"
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public voiceSettings: object = { enable: true, language: "en-US", speechRate: 1, silenceTimeout: 1200 };

  public onPromptRequest(): void {
    setTimeout(() => {
      const response: string = "Voice mode listens, sends what you said when you pause, and then answers aloud.";
      this.aiAssistViewComponent.addPromptResponse(response);
    }, 1000);
  }

  public onVoiceModeChange(args: AssistEventArgs): void {
    console.log(args.payload.active ? "Voice mode started" : "Voice mode ended");
  }
}
