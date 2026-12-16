import { Component } from '@angular/core';
import { DialogModule, ButtonPropsModel } from '@syncfusion/ej2-angular-popups';
import { WebMcp, DialogWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(DialogWebMcp);

@Component({
    imports: [DialogModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-dialog #dialog [ejsWebMcp]="dialog" [webMcpOptions]="webMcpOptions" header="Delete file" content="Delete Report.docx? This cannot be undone." [showCloseIcon]="true"
        width="320px" target="body" [buttons]="buttons"></ejs-dialog>`
})
export class AppComponent {
    public buttons: ButtonPropsModel[] = [
        { buttonModel: { content: 'Delete', isPrimary: true } },
        { buttonModel: { content: 'Cancel' } }
    ];

    public webMcpOptions: RegisterOptions = {
        name: 'dialog',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
            Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
