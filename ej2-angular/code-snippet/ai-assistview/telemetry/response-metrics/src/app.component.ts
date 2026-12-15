import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent promptPlaceholder="Type a message..." [showResponseMetrics]="true" (promptRequest)="onPromptRequest()"></ejs-aiassistview>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public onPromptRequest = () => {
        setTimeout(() => {
            let response = 'Response metrics show how long this answer took and how many tokens it used.';
            this.aiAssistViewComponent.addPromptResponse(response, true, {
                usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
                timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
            } as any);
        }, 1000);
    };
}
