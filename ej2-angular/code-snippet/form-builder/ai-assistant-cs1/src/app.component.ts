import { Component, ViewChild } from '@angular/core';
import { FormBuilder, AIAssistance, AIAssistantPromptRequestArgs } from '@syncfusion/ej2-form-builder';
import { FormBuilderComponent, FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';

FormBuilder.Inject(AIAssistance);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormBuilderModule],
  template: `
    <ejs-form-builder
      #formObj
      [aiAssistantSettings]="aiAssistantSettings"
      (aiAssistantPromptRequest)="onPromptRequest($event)">
    </ejs-form-builder>
  `
})
export class AppComponent {
  @ViewChild('formObj') public formObj?: FormBuilderComponent;

  public aiAssistantSettings = {
    enable: true,
    placeholder: 'Create a customer feedback form',
    promptSuggestions: [
      'Create a registration form',
      'Add contact details and consent fields'
    ],
    prompts: [
      {
        prompt: 'Create a login form',
        response: 'A login form with email, password, and submit fields'
      }
    ]
  };

  public async onPromptRequest(args: AIAssistantPromptRequestArgs): Promise<void> {
    const response = await this.getAIResponse(args.prompt);
    const builder = this.formObj;
    if (!builder) {
      throw new Error('Form Builder component is not available.');
    }

    if (args.source === 'build') {
      builder.schema = response;
      builder.addAIPromptResponse('The form is updated.', true, true);
    } else {
      builder.setPreviewFormData(response);
      builder.addAIPromptResponse('The form is filled.', true, true);
    }
  }

  private async getAIResponse(_prompt: string): Promise<never> {
    throw new Error('Implement this method using your AI service.');
  }
}
