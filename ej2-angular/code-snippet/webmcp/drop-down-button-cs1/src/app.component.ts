import { Component } from '@angular/core';
import { DropDownButtonModule } from '@syncfusion/ej2-angular-splitbuttons';
import { WebMcp, DropDownButtonWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(DropDownButtonWebMcp);

@Component({
    imports: [DropDownButtonModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<button ejs-dropdownbutton #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" [items]="items" content="Actions"></button>`
})
export class AppComponent {
    public items: object[] = [
        { id: 'edit', text: 'Edit' },
        { separator: true },
        { id: 'delete', text: 'Delete' }
    ];

    public webMcpOptions: RegisterOptions = {
        name: 'actions',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
            Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
        }
    };
}
