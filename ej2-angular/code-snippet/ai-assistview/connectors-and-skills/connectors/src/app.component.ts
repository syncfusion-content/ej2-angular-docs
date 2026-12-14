import { Component, ViewChild } from '@angular/core';
import { AIAssistViewComponent, AIAssistViewModule } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    imports: [AIAssistViewModule],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the AI AssistView component
    template: `<ejs-aiassistview id="aiAssistView" #aiAssistViewComponent promptPlaceholder="Type @ for connectors" [connectors]="connectors" [mcpServers]="mcpServers" [allowCustomConnectors]="true" (customConnectorAdd)="onCustomConnectorAdd($event)" (promptRequest)="onPromptRequest()"></ejs-aiassistview>`
})

export class AppComponent {
    @ViewChild('aiAssistViewComponent')
    public aiAssistViewComponent!: AIAssistViewComponent;

    public connectors: any[] = [
        {
            id: 'clock',
            name: 'World clock',
            description: 'Local time in any IANA time zone',
            status: 'connected',
            enabled: true,
            tools: [
                { id: 'get_local_time', description: 'Current date and time in an IANA time zone.', permission: 'allow' }
            ]
        }
    ];

    public mcpServers: any[] = [
        {
            id: 'deepwiki',
            name: 'DeepWiki',
            url: 'https://mcp.deepwiki.com/mcp',
            description: 'Documentation of public GitHub repositories'
        }
    ];

    public onCustomConnectorAdd = (args: any) => {
        args.status = 'connected';
    };

    public onPromptRequest = () => {
        setTimeout(() => {
            this.aiAssistViewComponent.addPromptResponse('Type @ in the prompt to pick a connector. The connectors in this view are the World clock and DeepWiki.');
        }, 1000);
    };
}
