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

    public promptSuggestions: string[] = ['Derive the quadratic formula'];

    // loads KaTeX on demand so that math in responses is rendered
    public libraryLoaders: any = {
        katex: () => import('katex').then(module => module.default)
    };

    public onPromptRequest = () => {
        setTimeout(() => {
            let defaultResponse = 'The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$\nx = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$$';
            this.aiAssistViewComponent.addPromptResponse(defaultResponse, true);
        }, 1000);
    };
}
