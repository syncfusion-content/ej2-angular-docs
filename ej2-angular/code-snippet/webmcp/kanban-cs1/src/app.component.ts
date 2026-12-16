import { Component } from '@angular/core';
import { KanbanModule } from '@syncfusion/ej2-angular-kanban';
import { WebMcp, KanbanWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(KanbanWebMcp);

@Component({
    imports: [KanbanModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-kanban #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" keyField="Status" [dataSource]="cards" [cardSettings]="cardSettings">
        <e-columns>
            <e-column headerText="To Do" keyField="Open"></e-column>
            <e-column headerText="In Progress" keyField="InProgress"></e-column>
            <e-column headerText="Done" keyField="Close"></e-column>
        </e-columns>
    </ejs-kanban>`
})
export class AppComponent {
    public cards: object[] = [
        { Id: 'Task 1', Status: 'Open', Summary: 'Analyze the new requirements' },
        { Id: 'Task 2', Status: 'InProgress', Summary: 'Fix the login issue' },
        { Id: 'Task 3', Status: 'Close', Summary: 'Update the release notes' }
    ];
    public cardSettings: object = { headerField: 'Id', contentField: 'Summary' };

    public webMcpOptions: RegisterOptions = {
        name: 'kanban',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['kanban.cards.read', 'kanban.dialog.update', 'kanban.view.update'],
            Editor: ['kanban.cards.create', 'kanban.cards.delete', 'kanban.cards.read', 'kanban.cards.update', 'kanban.columns.create', 'kanban.columns.delete', 'kanban.dialog.update', 'kanban.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
