import { Component } from "@angular/core";
import { AIAssistViewModule, CheckpointRestoreEventArgs, PromptRequestEventArgs, ResponseWriter } from "@syncfusion/ej2-angular-interactive-chat";

@Component({
  imports: [AIAssistViewModule],
  standalone: true,
  selector: "app-root",
  template: `<ejs-aiassistview
    id="aiAssistView"
    [promptSuggestions]="promptSuggestions"
    [showCheckpoints]="true"
    (promptRequest)="onPromptRequest($event)"
    (checkpointRestore)="onCheckpointRestore($event)"
  ></ejs-aiassistview>`,
})
export class AppComponent {
  public promptSuggestions: string[] = ["Rewrite the title of the README"];
  private readme: string = "Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.";
  private snapshots: { [key: string]: string } = {};
  private snapshotCount: number = 0;

  private applyEdit(writer: ResponseWriter, change: string, text: string): void {
    const before: string = this.readme;
    this.snapshotCount += 1;
    const id: string = "readme-" + this.snapshotCount;
    this.snapshots[id] = before;
    writer.addCheckpoint("Before: " + change, id);
    this.readme = text;
    writer.addDiff({ path: "README.md", before: before, after: text });
  }

  public onPromptRequest(args: PromptRequestEventArgs): void {
    const writer: ResponseWriter = args.responseWriter as ResponseWriter;
    if ((args.prompt || "").toLowerCase().indexOf("title") !== -1) {
      this.applyEdit(writer, "rewrite the title", "Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.");
    }
    setTimeout(() => {
      writer.addPromptResponse("I rewrote the title of the README. Choose Restore on the checkpoint to put the previous text back.", true);
    }, 1000);
  }

  public onCheckpointRestore(args: CheckpointRestoreEventArgs): void {
    const saved: string | undefined = this.snapshots[args.checkpointId];
    if (saved === undefined) {
      args.cancel = true;
      return;
    }
    this.readme = saved;
  }
}
