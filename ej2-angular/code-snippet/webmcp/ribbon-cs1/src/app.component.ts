import { Component } from '@angular/core';
import { RibbonModule } from '@syncfusion/ej2-angular-ribbon';
import { RibbonTabModel } from '@syncfusion/ej2-ribbon';
import { WebMcp, RibbonWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(RibbonWebMcp);

@Component({
    imports: [RibbonModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-ribbon #ribbon [ejsWebMcp]="ribbon" [webMcpOptions]="webMcpOptions" [tabs]="tabs"></ejs-ribbon>`
})
export class AppComponent {
    public tabs: RibbonTabModel[] = [{
        header: 'Home',
        groups: [{
            header: 'Clipboard',
            collections: [{ items: [
                { id: 'cut', type: 'Button', buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' } },
                { id: 'copy', type: 'Button', buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' } }
            ] }]
        }]
    }];

    public webMcpOptions: RegisterOptions = {
        name: 'ribbon',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['ribbon.groups.read', 'ribbon.groups.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update'],
            Editor: ['ribbon.groups.create', 'ribbon.groups.delete', 'ribbon.groups.read', 'ribbon.groups.update', 'ribbon.items.create', 'ribbon.items.delete', 'ribbon.items.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
