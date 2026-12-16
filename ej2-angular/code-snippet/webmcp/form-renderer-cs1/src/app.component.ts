import { Component } from '@angular/core';
import { FormRendererModule } from '@syncfusion/ej2-angular-form-renderer';
import { WebMcp, FormRendererWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(FormRendererWebMcp);

@Component({
    imports: [FormRendererModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-form-renderer #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" [schema]="schema" (submit)="onSubmit($event)"></ejs-form-renderer>`
})
export class AppComponent {
    public schema: any = {
        version: '0.1.0',
        properties: {
            firstName: { id: 'tb_first', name: 'firstName', type: 'string', label: 'First name', widget: 'textbox', required: true },
            email: { id: 'tb_email', name: 'email', type: 'string', label: 'Email', widget: 'textbox' },
            country: { id: 'dd_country', name: 'country', type: 'string', label: 'Country', widget: 'dropdown', options: ['India', 'United States'] }
        },
        layout: [{ type: 'field', propertyId: 'firstName' }, { type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'country' }]
    };

    public onSubmit(data: object): void {
        console.log(data);
    }

    public webMcpOptions: RegisterOptions = {
        name: 'form-renderer',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['formRenderer.data.read', 'formRenderer.fields.read', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run'],
            Editor: ['formRenderer.data.read', 'formRenderer.data.reset', 'formRenderer.data.update', 'formRenderer.fields.read', 'formRenderer.form.submit', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
