import { Component } from "@angular/core";
import { AIAssistViewModule, CallbackTransport, createTextFile, CreatedFile, RunSink } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    [provider]="provider"
    promptPlaceholder="Type a message..."
  ></ejs-aiassistview>`,
})
export class AppComponent {
  // The provider answers each prompt by sending text and two generated files to the response.
  public provider: CallbackTransport = new CallbackTransport((_request: unknown, sink: RunSink): void => {
    const notes: CreatedFile | string = createTextFile({
      format: "md",
      filename: "meeting-notes.md",
      content: "# Meeting notes\n\n- Agenda: review the release plan\n- Action: send the summary to the team",
    });
    const tasks: CreatedFile | string = createTextFile({
      format: "csv",
      filename: "action-items.csv",
      content: "id,task,owner\n1,Review release plan,Ana\n2,Send summary,Ben",
    });
    if (typeof notes === "string" || typeof tasks === "string") {
      sink.error(typeof notes === "string" ? notes : (tasks as string));
      sink.finish("error");
      return;
    }
    sink.text("I created the meeting notes and the action items. Select a file card to open it in the preview pane.");
    sink.file({ name: notes.name, mimeType: notes.mimeType, size: notes.size, url: notes.url });
    sink.file({ name: tasks.name, mimeType: tasks.mimeType, size: tasks.size, url: tasks.url });
    sink.finish("complete");
  });
}
