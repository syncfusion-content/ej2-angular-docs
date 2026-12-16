import { Component } from '@angular/core';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { WebMcp, SwitchWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(SwitchWebMcp);

@Component({
    imports: [SwitchModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-switch #switch [ejsWebMcp]="switch" [webMcpOptions]="webMcpOptions" [checked]="true" onLabel="On" offLabel="Off"></ejs-switch>`
})
export class AppComponent {
    public webMcpOptions: RegisterOptions = {
        name: 'switch',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['switch.labels.update', 'switch.state.read'],
            Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
