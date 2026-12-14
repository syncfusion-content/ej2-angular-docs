import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent promptPlaceholder="Type a message..." [showReasoning]="true" [showToolCalls]="true" reasoningEffort="medium" (promptRequest)="onPromptRequest()"></ejs-aiassistview>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public onPromptRequest = () => {
        setTimeout(() => {
            let response = 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.';
            this.aiAssistViewComponent.addPromptResponse(response, true, {
                reasoning: '- The bug fix is small and blocks users.\n- A refactor carries more risk before the fix is verified.',
                reasoningDurationMs: 3200
            } as any);
        }, 1000);
    };
}
