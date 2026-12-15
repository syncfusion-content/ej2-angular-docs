import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent [promptSuggestions]="promptSuggestions" (promptRequest)="onPromptRequest()"></ejs-aiassistview>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public promptSuggestions: string[] = ['Draw a CI/CD pipeline as a flowchart'];

    public onPromptRequest = () => {
        setTimeout(() => {
            let defaultResponse = 'A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```';
            this.aiAssistViewComponent.addPromptResponse(defaultResponse, true);
        }, 1000);
    };
}
