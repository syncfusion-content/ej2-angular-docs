import { Component } from '@angular/core';
import { FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';
import { WebMcp, FormBuilderWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(FormBuilderWebMcp);

@Component({
    imports: [FormBuilderModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-form-builder #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" [schema]="schema"></ejs-form-builder>`
})
export class AppComponent {
    public schema: any = {
        version: '0.1.0',
        properties: {
            email: { id: 'textbox_1', name: 'email', type: 'string', label: 'Email Address', widget: 'textbox' },
            phone: { id: 'textbox_2', name: 'phone', type: 'string', label: 'Phone', widget: 'textbox' }
        },
        layout: [{ type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'phone' }],
        settings: { name: 'Contact' }
    };

    public webMcpOptions: RegisterOptions = {
        name: 'form-builder',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.view.update'],
            Editor: ['formBuilder.fields.create', 'formBuilder.fields.delete', 'formBuilder.fields.update', 'formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.schema.update', 'formBuilder.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
