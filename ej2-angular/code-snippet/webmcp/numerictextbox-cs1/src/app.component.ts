import { Component } from '@angular/core';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { WebMcp, NumericTextBoxWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(NumericTextBoxWebMcp);

@Component({
    imports: [NumericTextBoxModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-numerictextbox #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" [value]="10" [min]="0" [max]="100" [step]="5" placeholder="Quantity" width="250px"></ejs-numerictextbox>`
})
export class AppComponent {
    public webMcpOptions: RegisterOptions = {
        name: 'quantity',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['numerictextbox.value.read'],
            Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
        },
        fields: { value: 'public' },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
