import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent [enableFeedback]="true" promptPlaceholder="Type a message..." (promptRequest)="onPromptRequest()" (responseFeedback)="onResponseFeedback($event)"></ejs-aiassistview>
    <p class="feedback-status">{{ lastRating }}</p>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public lastRating: string = 'No rating yet.';

    public onPromptRequest = () => {
        setTimeout(() => {
            let defaultResponse = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
            this.aiAssistViewComponent.addPromptResponse(defaultResponse);
        }, 1000);
    };

    public onResponseFeedback = (args: any) => {
        const feedback: any = args.payload;
        if (feedback.value === 'positive') {
            this.lastRating = 'Rated helpful.';
        } else if (feedback.value === 'negative') {
            this.lastRating = 'Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment;
        } else {
            this.lastRating = 'Rating cleared.';
        }
    };
}
