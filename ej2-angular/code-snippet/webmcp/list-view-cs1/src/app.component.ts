import { Component, OnDestroy, ViewChild } from '@angular/core';
import { ListViewModule } from '@syncfusion/ej2-angular-lists';
import { WebMcp, ListViewWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(ListViewWebMcp);

@Component({
    imports: [ListViewModule],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-listview #control (actionComplete)="onActionComplete()" [dataSource]="dataSource" [fields]="fields" [showCheckBox]="true"></ejs-listview>`
})
export class AppComponent implements OnDestroy {
    // The ListView has no 'created' event, so register it when its items are rendered.
    @ViewChild('control') public control?: object;
    private handle?: { dispose(): void };

    public dataSource: object[] = [
        { id: 'l1', text: 'Reply to the support ticket' },
        { id: 'l2', text: 'Review the pull request' },
        { id: 'l3', text: 'Book the meeting room' }
    ];
    public fields: object = { id: 'id', text: 'text' };

    public webMcpOptions: RegisterOptions = {
        name: 'tasks',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update'],
            Editor: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update']
        },
        fields: { id: 'public', text: 'public' },
        allowRawDataRead: true
    };

    public onActionComplete(): void {
        if (!this.handle && this.control) {
            this.handle = WebMcp.register(this.control, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
