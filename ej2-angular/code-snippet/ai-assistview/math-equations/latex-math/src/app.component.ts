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

    public promptSuggestions: string[] = ['Derive the quadratic formula'];

    public onPromptRequest = () => {
        setTimeout(() => {
            let defaultResponse = 'The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$';
            this.aiAssistViewComponent.addPromptResponse(defaultResponse, true);
        }, 1000);
    };
}
