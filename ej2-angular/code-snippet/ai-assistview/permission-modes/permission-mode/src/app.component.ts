import { Component, ViewChild } from "@angular/core";
import { AIAssistViewComponent, AIAssistViewModule } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    #aiAssistViewComponent
    [enablePermissionMode]="true"
    promptPlaceholder="Type a message..."
    (promptRequest)="onPromptRequest()"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  @ViewChild("aiAssistViewComponent")
  public aiAssistViewComponent!: AIAssistViewComponent;

  public onPromptRequest(): void {
    setTimeout(() => {
      const defaultResponse = 'Permission modes control which tool actions run without asking. Choose Manual, Auto or Bypass in the permission button below the composer.';
      this.aiAssistViewComponent.addPromptResponse(defaultResponse);
    }, 1000);
  }
}
