import { Component } from '@angular/core';
import { TreeGridModule, SortService, FilterService, PageService } from '@syncfusion/ej2-angular-treegrid';
import { WebMcp, TreeGridWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(TreeGridWebMcp);

@Component({
    imports: [TreeGridModule, EjsWebMcpDirective],
    providers: [SortService, FilterService, PageService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-treegrid #treegrid [ejsWebMcp]="treegrid" [webMcpOptions]="webMcpOptions" [dataSource]="tasks" childMapping="subtasks" [treeColumnIndex]="1" [allowSorting]="true" [allowFiltering]="true">
        <e-columns>
            <e-column field="TaskID" headerText="Task ID" [isPrimaryKey]="true" width="90" textAlign="Right"></e-column>
            <e-column field="TaskName" headerText="Task Name" width="180"></e-column>
            <e-column field="Owner" headerText="Owner" width="100"></e-column>
            <e-column field="Progress" headerText="Progress" width="100" textAlign="Right"></e-column>
        </e-columns>
    </ejs-treegrid>`
})
export class AppComponent {
    public tasks: object[] = [
        { TaskID: 1, TaskName: 'Planning', Owner: 'Ann', Progress: 60, subtasks: [
            { TaskID: 2, TaskName: 'Plan timeline', Owner: 'Bob', Progress: 100 },
            { TaskID: 3, TaskName: 'Plan budget', Owner: 'Cy', Progress: 20 }
        ] },
        { TaskID: 4, TaskName: 'Design', Owner: 'Dee', Progress: 10, subtasks: [
            { TaskID: 5, TaskName: 'Software specification', Owner: 'Ann', Progress: 0 }
        ] }
    ];

    public webMcpOptions: RegisterOptions = {
        name: 'tree-grid',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.read', 'treegrid.selection.update', 'treegrid.view.update'],
            Editor: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.create', 'treegrid.rows.delete', 'treegrid.rows.export', 'treegrid.rows.read', 'treegrid.rows.update', 'treegrid.selection.update', 'treegrid.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
