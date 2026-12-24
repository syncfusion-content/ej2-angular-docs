import { Component } from '@angular/core';
import { AutoCompleteModule } from '@syncfusion/ej2-angular-dropdowns';
import { WebMcp, AutoCompleteWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(AutoCompleteWebMcp);

@Component({
    imports: [AutoCompleteModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-autocomplete #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" [dataSource]="dataSource" [fields]="fields" value="a" placeholder="Choose a fruit" width="250px"></ejs-autocomplete>`
})
export class AppComponent {
    public dataSource: object[] = [
        { id: 'a', name: 'Apple' },
        { id: 'b', name: 'Banana' },
        { id: 'c', name: 'Cherry' }
    ];
    public fields: object = { value: 'id', text: 'name' };

    public webMcpOptions: RegisterOptions = {
        name: 'fruit',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['autocomplete.items.read', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.value.read', 'autocomplete.view.update'],
            Editor: ['autocomplete.items.create', 'autocomplete.items.read', 'autocomplete.items.update', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.state.update', 'autocomplete.value.delete', 'autocomplete.value.read', 'autocomplete.value.update', 'autocomplete.view.update']
        },
        fields: { id: 'public', name: 'public' },
        allowRawDataRead: true,
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
