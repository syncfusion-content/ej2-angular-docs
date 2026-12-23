import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent [promptSuggestions]="promptSuggestions" [libraryLoaders]="libraryLoaders" (promptRequest)="onPromptRequest()"></ejs-aiassistview>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public promptSuggestions: string[] = ['Draw a CI/CD pipeline as a flowchart'];

    // loads Mermaid on demand so that ```mermaid blocks in responses are rendered as diagrams
    public libraryLoaders: any = {
        mermaid: () => import('mermaid').then(module => module.default)
    };

    public onPromptRequest = () => {
        setTimeout(() => {
            let defaultResponse = 'A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```';
            this.aiAssistViewComponent.addPromptResponse(defaultResponse, true);
        }, 1000);
    };
}
